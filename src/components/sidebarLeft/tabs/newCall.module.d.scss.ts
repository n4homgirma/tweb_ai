export type Styles = {
  'modes': string;
  'picked': string;
  'row': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
