export type Styles = {
  'footer': string;
  'popup': string;
  'sticker': string;
  'table': string;
  'value': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
