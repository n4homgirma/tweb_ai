export type Styles = {
  'backdrop': string;
  'preview': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
