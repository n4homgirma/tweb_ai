export type Styles = {
  'center': string;
  'Container': string;
  'Grid': string;
  'GridValue': string;
  'Label': string;
  'Subtitle': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
