"""Draft outcomes in SQLite. Never stores or logs message or draft text."""
import os
import sqlite3
import threading
import time
from pathlib import Path
from typing import Optional

_DRAFTS_COLUMNS = {
    "request_id": "TEXT PRIMARY KEY",
    "created_at": "INTEGER NOT NULL",  # unix seconds, as the desktop build wrote them
    "provider": "TEXT NOT NULL",
    "model": "TEXT NOT NULL",
    "message_count": "INTEGER NOT NULL",
    "draft_chars": "INTEGER NOT NULL",
    "latency_ms": "INTEGER NOT NULL",
    "style_examples": "INTEGER NOT NULL DEFAULT 0",
    "kind": "TEXT NOT NULL DEFAULT 'draft'",  # draft, auto_send, auto_hold
}


class UnknownRequest(Exception):
    pass


class DuplicateFeedback(Exception):
    pass


class FeedbackStore:
    def __init__(self, path):
        self.path = str(path)
        if self.path != ":memory:":
            Path(self.path).parent.mkdir(parents=True, exist_ok=True, mode=0o700)
        self._lock = threading.Lock()
        self._db = sqlite3.connect(self.path, check_same_thread=False)
        if self.path != ":memory:":
            os.chmod(self.path, 0o600)
        self._migrate()

    def _migrate(self):
        with self._lock, self._db:
            cols = ", ".join(f"{name} {decl}" for name, decl in _DRAFTS_COLUMNS.items())
            self._db.execute(f"CREATE TABLE IF NOT EXISTS drafts ({cols})")
            self._db.execute(
                "CREATE TABLE IF NOT EXISTS feedback ("
                "request_id TEXT PRIMARY KEY REFERENCES drafts(request_id), "
                "created_at INTEGER NOT NULL, outcome TEXT NOT NULL, edit_distance INTEGER)"
            )
            # Older databases: add any column they lack (only the later ones can be missing,
            # and ADD COLUMN needs a default for NOT NULL).
            existing = {row[1] for row in self._db.execute("PRAGMA table_info(drafts)")}
            for name, decl in _DRAFTS_COLUMNS.items():
                if name not in existing:
                    self._db.execute(f"ALTER TABLE drafts ADD COLUMN {name} {decl}")

    def record_draft(self, *, request_id: str, provider: str, model: str, message_count: int,
                     draft_chars: int, latency_ms: int, style_examples: int = 0, kind: str = "draft"):
        with self._lock, self._db:
            self._db.execute(
                "INSERT INTO drafts (request_id, created_at, provider, model, message_count, "
                "draft_chars, latency_ms, style_examples, kind) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
                (request_id, int(time.time()), provider, model, message_count, draft_chars,
                 latency_ms, style_examples, kind),
            )

    def record_feedback(self, request_id: str, outcome: str, edit_distance: Optional[int] = None):
        with self._lock, self._db:
            if not self._db.execute("SELECT 1 FROM drafts WHERE request_id = ?", (request_id,)).fetchone():
                raise UnknownRequest(request_id)
            if self._db.execute("SELECT 1 FROM feedback WHERE request_id = ?", (request_id,)).fetchone():
                raise DuplicateFeedback(request_id)
            self._db.execute(
                "INSERT INTO feedback (request_id, outcome, edit_distance, created_at) VALUES (?, ?, ?, ?)",
                (request_id, outcome, edit_distance, int(time.time())),
            )

    def close(self):
        with self._lock:
            self._db.close()
