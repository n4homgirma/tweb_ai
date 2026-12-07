export type Styles = {
  'anonymous': string;
  'boldKey': string;
  'button': string;
  'cell': string;
  'key': string;
  'peer': string;
  'table': string;
  'value': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
