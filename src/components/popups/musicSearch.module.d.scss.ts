export type Styles = {
  'body': string;
  'empty': string;
  'loading': string;
  'popup': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
