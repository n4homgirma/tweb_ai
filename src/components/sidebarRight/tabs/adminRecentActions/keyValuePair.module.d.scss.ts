export type Styles = {
  'Border': string;
  'Container': string;
  'hoverable': string;
  'Value': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
