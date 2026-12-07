export type Styles = {
  'about': string;
  'limitLine': string;
  'limitLineHint': string;
  'popup': string;
  'popupContainer': string;
  'scrollableContent': string;
  'table': string;
  'tableKeyCell': string;
  'tableValue': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
