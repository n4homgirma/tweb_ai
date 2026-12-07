export type Styles = {
  'avatar': string;
  'backdrop': string;
  'body': string;
  'close': string;
  'container': string;
  'header': string;
  'popup': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
