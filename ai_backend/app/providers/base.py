from abc import ABC, abstractmethod
from dataclasses import dataclass
from typing import Literal

# gpt-oss models spend hidden reasoning tokens: a 256-token budget produced empty replies.
MAX_OUTPUT_TOKENS = 1024
TEMPERATURE = 0.7


@dataclass
class GenerationRequest:
    system: str
    prompt: str
    kind: Literal["draft", "auto"] = "draft"
    max_output_tokens: int = MAX_OUTPUT_TOKENS
    temperature: float = TEMPERATURE


class ProviderError(Exception):
    """`kind` becomes the API's `error` field: rate_limited maps to 429, anything else to 502."""

    def __init__(self, kind: str, message: str = ""):
        super().__init__(message or kind)
        self.kind = kind


class LLMProvider(ABC):
    name: str
    model: str

    @abstractmethod
    async def generate(self, request: GenerationRequest) -> str:
        ...

    async def aclose(self):
        pass
