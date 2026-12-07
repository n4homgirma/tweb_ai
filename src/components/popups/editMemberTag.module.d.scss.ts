export type Styles = {
  'popup': string;
  'preview': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
