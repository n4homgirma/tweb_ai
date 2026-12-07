export type Styles = {
  'active': string;
  'caret': string;
  'caret-blink': string;
  'digit': string;
  'digitContent': string;
  'disabled': string;
  'error': string;
  'input': string;
  'wrap': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
