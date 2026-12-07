export type Styles = {
  'button': string;
  'field': string;
  'focused': string;
  'wrap': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
