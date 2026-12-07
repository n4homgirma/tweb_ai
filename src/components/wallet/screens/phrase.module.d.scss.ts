export type Styles = {
  'grid': string;
  'warning': string;
  'warnings': string;
  'warningText': string;
  'word': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
