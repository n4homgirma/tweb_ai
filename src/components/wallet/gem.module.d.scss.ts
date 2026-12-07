export type Styles = {
  'canvas': string;
  'fallback': string;
  'gem': string;
  'still': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
