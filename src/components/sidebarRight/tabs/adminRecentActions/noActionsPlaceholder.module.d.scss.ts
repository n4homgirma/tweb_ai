export type Styles = {
  'Container': string;
  'Icon': string;
  'Overlay': string;
  'Title': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
