export type Styles = {
  'clickable': string;
  'drawing': string;
  'thumb': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
