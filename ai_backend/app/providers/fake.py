"""Deterministic replies for tests and offline work."""
import asyncio
import re
from typing import Callable, Optional, Union

from .base import GenerationRequest, LLMProvider, ProviderError

Reply = Union[str, Callable[[GenerationRequest], str]]


def _default_reply(request: GenerationRequest) -> str:
    lines = re.findall(r"^\[them\] (.*)$", request.prompt, re.MULTILINE)
    last = lines[-1][:60] if lines else ""
    text = f"[fake] reply to: {last}"
    # Offline auto-replies hold by default: nothing goes out without the owner.
    return f"HOLD\n{text}" if request.kind == "auto" else text


class FakeProvider(LLMProvider):
    def __init__(self, reply: Optional[Reply] = None, *, error: Optional[ProviderError] = None,
                 delay_s: float = 0.0, model: str = "fake-1"):
        self.name = "fake"
        self.model = model
        self.reply = reply
        self.error = error
        self.delay_s = delay_s
        self.requests: list[GenerationRequest] = []

    async def generate(self, request: GenerationRequest) -> str:
        self.requests.append(request)
        if self.delay_s:
            await asyncio.sleep(self.delay_s)
        if self.error:
            raise self.error
        if self.reply is None:
            return _default_reply(request)
        return self.reply(request) if callable(self.reply) else self.reply
