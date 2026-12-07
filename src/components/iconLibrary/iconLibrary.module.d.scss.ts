export type Styles = {
  'Grid': string;
  'Icon': string;
  'Name': string;
  'Popup': string;
  'Scrollable': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
