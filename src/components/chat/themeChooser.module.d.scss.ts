export type Styles = {
  'apply': string;
  'close': string;
  'container': string;
  'header': string;
  'pending': string;
  'plate': string;
  'sheet': string;
  'strip': string;
  'swapping': string;
  'title': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
