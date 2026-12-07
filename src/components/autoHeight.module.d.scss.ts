export type Styles = {
  'hasTransition': string;
  'outer': string;
  'overflowHidden': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
