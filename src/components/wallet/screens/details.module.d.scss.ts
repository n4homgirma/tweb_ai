export type Styles = {
  'address': string;
  'amount': string;
  'code': string;
  'fiat': string;
  'hero': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
