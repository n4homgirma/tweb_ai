export type Styles = {
  'icon': string;
  'row': string;
  'subtitle': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
