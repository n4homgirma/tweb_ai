export type Styles = {
  'hasStories': string;
  'Media': string;
  'MediaContent': string;
  'MediaIcon': string;
  'Subtitle': string;
  'Title': string;
  'UnreadBadge': string;
  'unreadPeerTitle': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
