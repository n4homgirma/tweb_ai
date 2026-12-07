export type Styles = {
  'active': string;
  'badge': string;
  'description': string;
  'hint': string;
  'limitLine': string;
  'limitLineNegative': string;
  'nextLevelStars': string;
  'popup': string;
  'popupButton': string;
  'popupContainer': string;
  'previewButton': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
