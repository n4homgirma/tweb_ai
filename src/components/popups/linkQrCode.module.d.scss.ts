export type Styles = {
  'about': string;
  'body': string;
  'card': string;
  'popup': string;
  'qr': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
