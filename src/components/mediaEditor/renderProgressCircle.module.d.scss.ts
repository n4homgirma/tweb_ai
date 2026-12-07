export type Styles = {
  'fill': string;
  'ring': string;
  'wrap': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
