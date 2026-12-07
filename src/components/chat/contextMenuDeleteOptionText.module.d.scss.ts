export type Styles = {
  'Container': string;
  'Icon': string;
  'Subtitle': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
