export type Styles = {
  'Container': string;
  'forum': string;
  'Photo': string;
  'rounded': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
