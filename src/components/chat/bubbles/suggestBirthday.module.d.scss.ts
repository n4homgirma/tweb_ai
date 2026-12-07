export type Styles = {
  'cake': string;
  'col': string;
  'content': string;
  'label': string;
  'wrap': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
