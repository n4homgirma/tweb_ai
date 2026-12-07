import rootScope from '@lib/rootScope';

/**
 * The chats AI drafts are turned on in, per account, in this browser (the top bar's toggle). Kept apart from the
 * app's own state so the AI layer stays out of upstream files. Turning a chat on is the user's consent for that
 * chat: nothing is sent to the AI backend from a chat that is off.
 */
const STORAGE_PREFIX = 'tweb-ai-drafts:';

const listeners = new Set<() => void>();

function storageKey() {
  return STORAGE_PREFIX + rootScope.myId;
}

function read(): Set<string> {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey()) || '[]');
    return new Set(Array.isArray(value) ? value.map(String) : []);
  } catch{
    return new Set();
  }
}

export function isAiDraftsEnabled(peerId: PeerId) {
  return read().has(String(peerId));
}

export function setAiDraftsEnabled(peerId: PeerId, enabled: boolean) {
  const peers = read();
  if(enabled) peers.add(String(peerId));
  else peers.delete(String(peerId));
  localStorage.setItem(storageKey(), JSON.stringify([...peers]));
  listeners.forEach((listener) => listener());
}

/** Returns the unsubscribe. */
export function onAiDraftsChange(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
