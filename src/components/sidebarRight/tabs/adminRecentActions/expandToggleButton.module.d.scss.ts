export type Styles = {
  'first': string;
  'Icon': string;
  'Placeholder': string;
  'second': string;
  'toggled': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
