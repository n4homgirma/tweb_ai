# AI backend

Local service for the AI reply drafts (spec: `../AI_LAYER_REBUILD.md` §2). It holds the Groq key, builds the
prompts and is the only thing that talks to the AI provider. The browser never sees the key or the token.

## Setup

```bash
cd ai_backend
uv venv --python 3.15 .venv            # or: python3 -m venv .venv
uv pip install --python .venv/bin/python -r requirements.txt
cp .env.example .env                    # then set GROQ_API_KEY (or PROVIDER=fake)
```

## Run

```bash
.venv/bin/uvicorn app.main:app_from_env --factory --host 127.0.0.1 --port 8765
```

On first run it creates `~/.tdesktop_ai/token` (mode 0600). Every endpoint except `/health` needs
`Authorization: Bearer <token>`. Feedback goes to `~/.tdesktop_ai/feedback.db` (no message text, ever).

## From tweb

The dev server (`pnpm start`) forwards `/ai/*` to the backend and adds the token on the Node side
(`scripts/ai-backend-proxy.mjs`), so the page calls `fetch('/ai/v1/draft-reply', …)` on its own origin.
Only same-origin requests to a loopback host are forwarded. `TWEB_AI_BACKEND_URL` and `TWEB_AI_TOKEN_PATH`
override the backend address and the token file. With the backend down the proxy answers 503
`backend_unavailable`.

## Endpoints

| Method | Path | Body → response |
|---|---|---|
| GET | `/health` | → `{status, provider}` |
| POST | `/v1/draft-reply` | `{chat_id, messages: [{role: me\|them, text ≤4000, ts?}] (1–10), style_examples: [≤500] (0–15)}` → `{draft, provider, model, request_id}` |
| POST | `/v1/auto-reply` | `{chat_id, messages (1–100)}` → `{action: send\|hold, reason: ""\|keyword\|model, text, provider, model, request_id}` |
| POST | `/v1/feedback` | `{request_id, outcome: sent_unchanged\|sent_edited\|rejected\|auto_sent, edit_distance?}` → `{status}` |

Errors are `{error, request_id}`: 401 `unauthorized`, 404 `unknown_request`, 409 `in_flight` / `duplicate`,
422 invalid body, 429 `rate_limited`, 502 provider failure or `empty`, 504 `timeout` (18 s deadline).

## Tests

```bash
.venv/bin/python -m pytest -q
```
