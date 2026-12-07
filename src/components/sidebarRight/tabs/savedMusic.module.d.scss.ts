export type Styles = {
  'container': string;
  'empty': string;
  'list': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
