export type Styles = {
  'container': string;
  'items': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
