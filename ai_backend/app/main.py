"""FastAPI app: token check → one request per chat → prompt builder → LLMProvider."""
import asyncio
import logging
import secrets
import time
import uuid
from contextlib import asynccontextmanager
from typing import Optional

from fastapi import Depends, FastAPI, Request
from fastapi.responses import JSONResponse

from .config import Settings, ensure_token
from .feedback import DuplicateFeedback, FeedbackStore, UnknownRequest
from .prompts import AUTO_INSTRUCTION, SYSTEM_INSTRUCTION, build_prompt, parse_auto_reply
from .providers.base import GenerationRequest, LLMProvider, ProviderError
from .providers.fake import FakeProvider
from .providers.openai_compat import OpenAICompatProvider
from .safety import needs_owner
from .schemas import (AutoReplyRequest, AutoReplyResponse, DraftRequest, DraftResponse,
                      FeedbackRequest)

# Logs carry request IDs, statuses and timings only: never message or draft text.
log = logging.getLogger("ai_backend")


class ApiError(Exception):
    def __init__(self, status: int, error: str, request_id: str = ""):
        self.status = status
        self.error = error
        self.request_id = request_id


def _new_request_id() -> str:
    return uuid.uuid4().hex[:12]


def create_app(settings: Settings, provider: LLMProvider, store: FeedbackStore,
               auto_provider: Optional[LLMProvider] = None, token: Optional[str] = None) -> FastAPI:
    token = token if token is not None else ensure_token(settings.token_path)
    auto_provider = auto_provider or provider
    in_flight: set[str] = set()

    @asynccontextmanager
    async def lifespan(_app):
        yield
        await provider.aclose()
        if auto_provider is not provider:
            await auto_provider.aclose()
        store.close()

    app = FastAPI(title="tweb AI backend", lifespan=lifespan, docs_url=None, redoc_url=None, openapi_url=None)

    @app.exception_handler(ApiError)
    async def _api_error(_request: Request, exc: ApiError):
        return JSONResponse(status_code=exc.status, content={"error": exc.error, "request_id": exc.request_id})

    def require_token(request: Request):
        header = request.headers.get("authorization", "")
        scheme, _, value = header.partition(" ")
        if scheme.lower() != "bearer" or not secrets.compare_digest(value.strip().encode(), token.encode()):
            raise ApiError(401, "unauthorized")

    async def generate(chat_id, request_id: str, gen: GenerationRequest, llm: LLMProvider) -> tuple[str, int]:
        """Runs one provider call for a chat; returns (text, latency_ms)."""
        key = str(chat_id)
        if key in in_flight:
            raise ApiError(409, "in_flight", request_id)
        in_flight.add(key)
        started = time.monotonic()
        try:
            text = (await asyncio.wait_for(llm.generate(gen), settings.request_deadline_s)).strip()
        except asyncio.TimeoutError:
            log.warning("request %s: deadline hit", request_id)
            raise ApiError(504, "timeout", request_id)
        except ProviderError as e:
            log.warning("request %s: provider error %s", request_id, e.kind)
            raise ApiError(429 if e.kind == "rate_limited" else 502, e.kind, request_id)
        finally:
            in_flight.discard(key)
        latency_ms = int((time.monotonic() - started) * 1000)
        log.info("request %s: %s/%s in %d ms", request_id, llm.name, llm.model, latency_ms)
        return text, latency_ms

    @app.get("/health")
    async def health():
        return {"status": "ok", "provider": provider.name}

    @app.post("/v1/draft-reply", response_model=DraftResponse, dependencies=[Depends(require_token)])
    async def draft_reply(body: DraftRequest):
        request_id = _new_request_id()
        gen = GenerationRequest(system=SYSTEM_INSTRUCTION, prompt=build_prompt(body.messages, body.style_examples))
        text, latency_ms = await generate(body.chat_id, request_id, gen, provider)
        if not text:
            raise ApiError(502, "empty", request_id)
        store.record_draft(request_id=request_id, provider=provider.name, model=provider.model,
                           message_count=len(body.messages), draft_chars=len(text), latency_ms=latency_ms,
                           style_examples=len(body.style_examples), kind="draft")
        return DraftResponse(draft=text, provider=provider.name, model=provider.model, request_id=request_id)

    @app.post("/v1/auto-reply", response_model=AutoReplyResponse, dependencies=[Depends(require_token)])
    async def auto_reply(body: AutoReplyRequest):
        request_id = _new_request_id()
        gen = GenerationRequest(system=AUTO_INSTRUCTION, prompt=build_prompt(body.messages), kind="auto")
        output, latency_ms = await generate(body.chat_id, request_id, gen, auto_provider)
        action, text = parse_auto_reply(output)
        if not text:
            raise ApiError(502, "empty", request_id)
        reason = "" if action == "send" else "model"
        if action == "send" and needs_owner(body.messages):
            action, reason = "hold", "keyword"
        store.record_draft(request_id=request_id, provider=auto_provider.name, model=auto_provider.model,
                           message_count=len(body.messages), draft_chars=len(text), latency_ms=latency_ms,
                           kind=f"auto_{action}")
        return AutoReplyResponse(action=action, reason=reason, text=text, provider=auto_provider.name,
                                 model=auto_provider.model, request_id=request_id)

    @app.post("/v1/feedback", dependencies=[Depends(require_token)])
    async def feedback(body: FeedbackRequest):
        try:
            store.record_feedback(body.request_id, body.outcome, body.edit_distance)
        except UnknownRequest:
            raise ApiError(404, "unknown_request", body.request_id)
        except DuplicateFeedback:
            raise ApiError(409, "duplicate", body.request_id)
        return {"status": "ok"}

    return app


def _provider_from_settings(settings: Settings, model: str) -> LLMProvider:
    if settings.provider == "fake":
        return FakeProvider()
    return OpenAICompatProvider(name="groq", base_url=settings.groq_base_url, api_key=settings.groq_api_key,
                                model=model, timeout_s=settings.request_deadline_s)


def app_from_env() -> FastAPI:
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
    settings = Settings()
    if settings.provider == "groq" and not settings.groq_api_key.strip():
        raise SystemExit(
            "AI backend: GROQ_API_KEY is empty. Put your key in ai_backend/.env "
            "(https://console.groq.com/keys), or set PROVIDER=fake to run without one."
        )
    provider =_provider_from_settings(settings, settings.groq_model)
    auto_provider = None
    if settings.provider != "fake" and settings.groq_auto_model and settings.groq_auto_model != settings.groq_model:
        auto_provider = _provider_from_settings(settings, settings.groq_auto_model)
    store = FeedbackStore(settings.feedback_path)
    return create_app(settings, provider, store, auto_provider)
