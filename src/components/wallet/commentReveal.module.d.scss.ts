export type Styles = {
  'cell': string;
  'ink': string;
  'isBlown': string;
  'isWaving': string;
  'over': string;
  'text': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
