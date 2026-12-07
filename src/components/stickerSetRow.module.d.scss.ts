export type Styles = {
  'setAction': string;
  'setRow': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
