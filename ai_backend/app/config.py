import os
import secrets
from pathlib import Path
from typing import Literal

from pydantic_settings import BaseSettings, SettingsConfigDict

ENV_FILE = Path(__file__).resolve().parent.parent / ".env"


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=ENV_FILE, env_file_encoding="utf-8", extra="ignore")

    provider: Literal["groq", "fake"] = "groq"
    groq_api_key: str = ""
    groq_model: str = "openai/gpt-oss-20b"
    groq_auto_model: str = ""
    groq_base_url: str = "https://api.groq.com/openai/v1"
    # Total time per request, retries included; must stay below the client timeout (20 s).
    request_deadline_s: float = 18.0
    data_dir: Path = Path("~/.tdesktop_ai")

    @property
    def data_path(self) -> Path:
        return self.data_dir.expanduser()

    @property
    def token_path(self) -> Path:
        return self.data_path / "token"

    @property
    def feedback_path(self) -> Path:
        return self.data_path / "feedback.db"


def ensure_token(path: Path) -> str:
    """Return the bearer token, creating it (mode 0600) on first run."""
    path.parent.mkdir(parents=True, exist_ok=True, mode=0o700)
    if path.exists():
        token = path.read_text(encoding="utf-8").strip()
        if token:
            return token
    token = secrets.token_urlsafe(32)
    fd = os.open(path, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "w", encoding="utf-8") as f:
        f.write(token)
    os.chmod(path, 0o600)
    return token
