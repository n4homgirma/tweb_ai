export type Styles = {
  'item': string;
  'lifted': string;
  'reordering': string;
  'section': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
