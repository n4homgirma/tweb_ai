export type Styles = {
  'avatarMedia': string;
  'editorFields': string;
  'empty': string;
  'footerAction': string;
  'hero': string;
  'hiddenPeerIcon': string;
  'peerAvatar': string;
  'peerAvatarOverlay': string;
  'pendingCount': string;
  'primaryButton': string;
  'saveCorner': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
