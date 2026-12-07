export type Styles = {
  'canvas': string;
  'field': string;
  'interactive': string;
  'star': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
