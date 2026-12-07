from typing import Annotated, Literal, Optional, Union

from pydantic import BaseModel, Field, StringConstraints

MAX_MESSAGE_LEN = 4000
MAX_DRAFT_MESSAGES = 10
MAX_AUTO_MESSAGES = 100
MAX_STYLE_EXAMPLES = 15
MAX_STYLE_LEN = 500


class ChatMessage(BaseModel):
    role: Literal["me", "them"]
    text: str = Field(min_length=1, max_length=MAX_MESSAGE_LEN)
    # Accepted from the client but never put in a prompt.
    ts: Optional[int] = None


ChatId = Union[int, str]
StyleExample = Annotated[str, StringConstraints(max_length=MAX_STYLE_LEN)]


class DraftRequest(BaseModel):
    chat_id: ChatId
    messages: list[ChatMessage] = Field(min_length=1, max_length=MAX_DRAFT_MESSAGES)
    style_examples: list[StyleExample] = Field(default_factory=list, max_length=MAX_STYLE_EXAMPLES)


class DraftResponse(BaseModel):
    draft: str
    provider: str
    model: str
    request_id: str


class AutoReplyRequest(BaseModel):
    chat_id: ChatId
    messages: list[ChatMessage] = Field(min_length=1, max_length=MAX_AUTO_MESSAGES)


class AutoReplyResponse(BaseModel):
    action: Literal["send", "hold"]
    reason: Literal["", "keyword", "model"]
    text: str
    provider: str
    model: str
    request_id: str


Outcome = Literal["sent_unchanged", "sent_edited", "rejected", "auto_sent"]


class FeedbackRequest(BaseModel):
    request_id: str = Field(min_length=1, max_length=64)
    outcome: Outcome
    edit_distance: Optional[int] = Field(default=None, ge=0)
