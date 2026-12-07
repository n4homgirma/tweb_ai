export type Styles = {
  'caption': string;
  'captionSubtitle': string;
  'captionTitle': string;
  'popup': string;
  'popupBody': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
