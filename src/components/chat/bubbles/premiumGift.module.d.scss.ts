export type Styles = {
  'bubble': string;
  'sticker': string;
  'subtitle': string;
  'withMedia': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
