import type Chat from '@components/chat/chat';
import type ChatInput from '@components/chat/input';
import type ListenerSetter from '@helpers/listenerSetter';
import type {User} from '@layer';
import type {LangPackKey} from '@lib/langPack';
import ButtonIcon from '@components/buttonIcon';
import {toastNew} from '@components/toast';
import {ChatType} from '@components/chat/chatType';
import {getChatInputEditor} from '@components/chat/inputEditor/registry';
import {attachClickEvent} from '@helpers/dom/clickEvent';
import rootScope from '@lib/rootScope';
import {isAiDraftsEnabled, onAiDraftsChange, setAiDraftsEnabled} from '@lib/aiDrafts/chats';
import {AiDraftError, AiDraftMessage, AiDraftRequestError, requestAiDraft} from '@lib/aiDrafts/client';

// AI_LAYER_REBUILD.md §3: what one draft reads.
const SCAN_LIMIT = 30;
const MAX_MESSAGES = 10;
const MAX_MESSAGE_LEN = 4000;
const STYLE_SCAN_LIMIT = 200;
const MAX_STYLE_EXAMPLES = 15;
const MAX_STYLE_LEN = 500;

const ERROR_KEYS: {[reason in AiDraftError]: LangPackKey} = {
  unavailable: 'AiDrafts.Unavailable',
  timeout: 'AiDrafts.Timeout',
  in_flight: 'AiDrafts.InFlight',
  failed: 'AiDrafts.Failed'
};

/** The peers a draft is being generated for: one request per chat. */
const inFlight = new Set<PeerId>();

/** 1:1 chats with real people only: not bots, Saved Messages, groups, channels or threads. */
export function canUseAiDrafts(chat: Chat) {
  const {peerId} = chat;
  if(chat.type !== ChatType.Chat || !peerId?.isUser() || peerId === rootScope.myId || chat.threadId) {
    return false;
  }

  const user = chat.peer as User.user;
  return !!user && user._ === 'user' && !user.pFlags.bot && !user.pFlags.deleted && !user.pFlags.support;
}

/** The top bar's switch for the open chat. `verify` shows it and puts it in the chat's state. */
export function createAiDraftsToggle(chat: Chat, listenerSetter: ListenerSetter) {
  const element = ButtonIcon('ai_letters force-show-on-mobile', {ariaLabel: 'AiDrafts.Toggle'});
  element.setAttribute('aria-pressed', 'false');

  const sync = () => {
    const enabled = canUseAiDrafts(chat) && isAiDraftsEnabled(chat.peerId);
    element.classList.toggle('active', enabled);
    element.setAttribute('aria-pressed', String(enabled));
  };

  attachClickEvent(element, () => {
    if(!canUseAiDrafts(chat)) return;
    const enabled = !isAiDraftsEnabled(chat.peerId);
    setAiDraftsEnabled(chat.peerId, enabled);
    toastNew({langPackKey: enabled ? 'AiDrafts.On' : 'AiDrafts.Off'});
  }, {listenerSetter});

  listenerSetter.addCleanup(onAiDraftsChange(sync));

  return {
    element,
    verify: () => {
      sync();
      return canUseAiDrafts(chat);
    }
  };
}

function cut(text: string, max: number) {
  return text.length > max ? text.slice(0, max) : text;
}

async function collect(chatInput: ChatInput, peerId: PeerId) {
  const recent = await chatInput.managers.appMessagesManager.getRecentTexts(peerId, STYLE_SCAN_LIMIT);

  const conversation = recent.slice(0, SCAN_LIMIT).filter(({text}) => text.trim()).slice(0, MAX_MESSAGES);
  const messages: AiDraftMessage[] = conversation.reverse().map(({out, text}) => ({
    role: out ? 'me' : 'them',
    text: cut(text, MAX_MESSAGE_LEN)
  }));

  // the owner's own earlier messages in this chat, not those already in the conversation
  const styleExamples = recent
  .slice(SCAN_LIMIT)
  .filter(({out, text}) => out && text.trim())
  .slice(0, MAX_STYLE_EXAMPLES)
  .map(({text}) => cut(text, MAX_STYLE_LEN));

  return {messages, styleExamples};
}

/** The composer's AI button: shown in a chat that has AI drafts on, it puts a draft in the field. Never sends. */
export function createAiDraftButton(chatInput: ChatInput) {
  const element = ButtonIcon('ai_filled chat-input-ai-draft-button hide', {noRipple: true, ariaLabel: 'AiDrafts.Button'});

  const update = () => {
    const {chat} = chatInput;
    element.classList.toggle('hide', !(canUseAiDrafts(chat) && isAiDraftsEnabled(chat.peerId)));
  };

  attachClickEvent(element, async() => {
    const {chat} = chatInput;
    const {peerId, threadId, type} = chat;
    if(!canUseAiDrafts(chat) || !isAiDraftsEnabled(peerId) || inFlight.has(peerId)) return;

    const middleware = chatInput.getMiddleware();
    // * the draft goes in only where it was asked for: never into another chat opened meanwhile
    const isCurrent = () => middleware() && chat.peerId === peerId && chat.threadId === threadId &&
      chat.type === type && !chatInput.editMsgId && chatInput.messageInput.isConnected;

    inFlight.add(peerId);
    element.classList.add('is-loading');
    try {
      const {messages, styleExamples} = await collect(chatInput, peerId);
      if(!messages.length) {
        toastNew({langPackKey: 'AiDrafts.NoMessages'});
        return;
      }

      toastNew({langPackKey: 'AiDrafts.Generating'});
      const draft = await requestAiDraft({chatId: peerId, messages, styleExamples});
      if(!isCurrent()) return;

      const editor = getChatInputEditor(chatInput.messageInput);
      if(editor) {
        // * one step of the field's history: Undo puts back what was there
        editor.separateHistory();
        editor.replaceAllText(draft);
        editor.separateHistory();
        chatInput.messageInput.focus();
      } else {
        chatInput.setInputValue(draft);
      }
    } catch(err) {
      const reason = err instanceof AiDraftRequestError ? err.reason : 'failed';
      toastNew({langPackKey: ERROR_KEYS[reason]});
    } finally {
      inFlight.delete(peerId);
      element.classList.remove('is-loading');
    }
  }, {listenerSetter: chatInput.listenerSetter});

  chatInput.listenerSetter.addCleanup(onAiDraftsChange(update));

  return {element, update};
}
