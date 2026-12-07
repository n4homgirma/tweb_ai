export type Styles = {
  'clip': string;
  'closing': string;
  'entering': string;
  'fading': string;
  'gif': string;
  'inPlace': string;
  'leaving': string;
  'MediaPeek': string;
  'MediaPeekEmoji': string;
  'MediaPeekFrame': string;
  'MediaPeekItem': string;
  'MediaPeekMedia': string;
  'MediaPeekMover': string;
  'switching': string;
  'visible': string;
  'withEffect': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
