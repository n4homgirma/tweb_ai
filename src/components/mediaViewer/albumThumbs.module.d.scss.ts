export type Styles = {
  'isCurrent': string;
  'media': string;
  'strip': string;
  'thumb': string;
  'thumb-appear': string;
  'track': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
