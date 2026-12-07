export type Styles = {
  'fadeIn': string;
  'failure': string;
  'paste': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
