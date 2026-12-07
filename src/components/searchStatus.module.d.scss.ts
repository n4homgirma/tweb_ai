export type Styles = {
  'empty': string;
  'loading': string;
  'preloader': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
