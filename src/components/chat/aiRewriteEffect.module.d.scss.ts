export type Styles = {
  'band': string;
  'glass': string;
  'halo': string;
  'layer': string;
  'letters': string;
  'lit': string;
  'piece': string;
  'text': string;
  'word': string;
  'wordGlow': string;
  'wordSettled': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
