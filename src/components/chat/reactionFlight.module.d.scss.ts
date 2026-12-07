export type Styles = {
  'flight': string;
  'landing': string;
  'path': string;
  'picture': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
