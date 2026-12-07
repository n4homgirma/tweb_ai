export type Styles = {
  'body': string;
  'glow': string;
  'holder': string;
  'shape': string;
  'sparkles': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
