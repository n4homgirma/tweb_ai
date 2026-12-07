export type Styles = {
  'added': string;
  'Button': string;
  'Container': string;
  'removed': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
