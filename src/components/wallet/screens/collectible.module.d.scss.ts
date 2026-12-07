export type Styles = {
  'description': string;
  'owner': string;
  'table': string;
  'tableCell': string;
  'tableKey': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
