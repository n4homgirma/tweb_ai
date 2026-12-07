export type Styles = {
  'button': string;
  'buttonIcon': string;
  'buttons': string;
  'buttonSelected': string;
  'buttonText': string;
  'card': string;
  'cardTitle': string;
  'carousel': string;
  'carouselHidden': string;
  'content': string;
  'contentTitle': string;
  'description': string;
  'empty': string;
  'host': string;
  'hostHidden': string;
  'mount': string;
  'nav': string;
  'navButton': string;
  'peers': string;
  'placeholder': string;
  'scrollable': string;
  'selectChat': string;
  'selectChatPill': string;
  'selectChatShown': string;
  'slot': string;
  'slotActive': string;
  'stage': string;
  'stickerSet': string;
  'stickerSetCover': string;
  'stickerSetName': string;
  'stickerSets': string;
  'themes': string;
  'toggleButton': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
