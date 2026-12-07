export type Styles = {
  'button': string;
  'content': string;
  'description': string;
  'screen': string;
  'title': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
