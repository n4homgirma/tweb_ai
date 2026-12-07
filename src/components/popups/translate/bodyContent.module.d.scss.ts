export type Styles = {
  'bodyContent': string;
  'card': string;
  'exit': string;
  'footerButtons': string;
  'okButton': string;
  'scrollable': string;
  'scrollableContent': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
