/**
 * Talks to the local AI backend (`ai_backend/`) through the dev server's `/ai` proxy
 * (`scripts/ai-backend-proxy.mjs`), which adds the token: the page never holds it.
 */
const ENDPOINT = '/ai/v1/draft-reply';
const CLIENT_TIMEOUT_MS = 20_000; // the backend gives up at 18 s

export type AiDraftMessage = {role: 'me' | 'them', text: string};

export type AiDraftError = 'unavailable' | 'timeout' | 'in_flight' | 'failed';

export class AiDraftRequestError extends Error {
  constructor(public reason: AiDraftError) {
    super(reason);
  }
}

function reasonForStatus(status: number): AiDraftError {
  switch(status) {
    case 401: // the token is wrong or missing: as good as no backend
    case 403:
    case 503: // the proxy could not reach the backend
      return 'unavailable';
    case 504:
      return 'timeout';
    case 409:
      return 'in_flight';
    default:
      return 'failed';
  }
}

export async function requestAiDraft(options: {
  chatId: PeerId,
  messages: AiDraftMessage[],
  styleExamples: string[]
}): Promise<string> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), CLIENT_TIMEOUT_MS);
  try {
    let response: Response;
    try {
      response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          chat_id: String(options.chatId),
          messages: options.messages,
          style_examples: options.styleExamples
        }),
        signal: controller.signal
      });
    } catch(err) {
      throw new AiDraftRequestError((err as Error)?.name === 'AbortError' ? 'timeout' : 'unavailable');
    }

    if(!response.ok) {
      throw new AiDraftRequestError(reasonForStatus(response.status));
    }

    let draft: string;
    try {
      draft = ((await response.json()) as {draft?: string}).draft?.trim();
    } catch(err) {
      throw new AiDraftRequestError((err as Error)?.name === 'AbortError' ? 'timeout' : 'failed');
    }
    if(!draft) throw new AiDraftRequestError('failed');
    return draft;
  } finally {
    clearTimeout(timeout);
  }
}
