export type Styles = {
  'buttons': string;
  'graph': string;
  'popup': string;
  'popupContainer': string;
  'starsBalance': string;
  'table': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
