export type Styles = {
  'addon': string;
  'text': string;
  'wrap': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
