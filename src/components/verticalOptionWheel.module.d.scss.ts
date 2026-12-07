export type Styles = {
  'Container': string;
  'Divider': string;
  'EmptyOption': string;
  'hidden': string;
  'lower': string;
  'Option': string;
  'Scrollable': string;
  'upper': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
