"""OpenAI-compatible chat completions over httpx (Groq by default)."""
import asyncio
import logging

import httpx

from .base import GenerationRequest, LLMProvider, ProviderError

log = logging.getLogger("ai_backend.provider")

MAX_RETRIES = 2
MAX_RETRY_WAIT_S = 10.0


def _retry_after(response: httpx.Response, attempt: int) -> float:
    value = response.headers.get("retry-after")
    try:
        wait = float(value) if value is not None else 0.5 * (2 ** attempt)
    except ValueError:
        wait = 0.5 * (2 ** attempt)
    return max(0.0, min(wait, MAX_RETRY_WAIT_S))


class OpenAICompatProvider(LLMProvider):
    def __init__(self, *, name: str, base_url: str, api_key: str, model: str, timeout_s: float):
        if not api_key:
            raise ValueError(f"{name}: API key is not set")
        self.name = name
        self.model = model
        self._client = httpx.AsyncClient(
            base_url=base_url.rstrip("/"),
            headers={"Authorization": f"Bearer {api_key}"},
            timeout=timeout_s,
        )

    async def generate(self, request: GenerationRequest) -> str:
        body = {
            "model": self.model,
            "messages": [
                {"role": "system", "content": request.system},
                {"role": "user", "content": request.prompt},
            ],
            "temperature": request.temperature,
            "max_tokens": request.max_output_tokens,
        }
        for attempt in range(MAX_RETRIES + 1):
            try:
                response = await self._client.post("/chat/completions", json=body)
            except httpx.TimeoutException as e:
                raise ProviderError("upstream_timeout") from e
            except httpx.HTTPError as e:
                raise ProviderError("unavailable", type(e).__name__) from e

            status = response.status_code
            if (status == 429 or status >= 500) and attempt < MAX_RETRIES:
                wait = _retry_after(response, attempt)
                log.info("provider %s returned %s, retrying in %.1fs", self.name, status, wait)
                await asyncio.sleep(wait)
                continue
            if status == 429:
                raise ProviderError("rate_limited")
            if status >= 500:
                raise ProviderError("upstream_error", f"status {status}")
            if status >= 400:
                raise ProviderError("bad_request", f"status {status}")

            try:
                data = response.json()
                content = data["choices"][0]["message"].get("content") or ""
            except (ValueError, KeyError, IndexError, TypeError) as e:
                raise ProviderError("bad_response") from e
            return content.strip()
        raise ProviderError("upstream_error")  # unreachable

    async def aclose(self):
        await self._client.aclose()
