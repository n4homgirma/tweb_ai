export type Styles = {
  'active': string;
  'index': string;
  'letter': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
