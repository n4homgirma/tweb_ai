export type Styles = {
  'circle': string;
  'colors': string;
  'none': string;
  'noTag': string;
  'option': string;
  'preview': string;
  'selected': string;
  'wrapper': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
