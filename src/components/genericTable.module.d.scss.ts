export type Styles = {
  'border': string;
  'bordered': string;
  'cellAlignCenter': string;
  'cellAlignRight': string;
  'cellValignBottom': string;
  'cellValignMiddle': string;
  'genericCell': string;
  'genericHeaderCell': string;
  'genericRow': string;
  'genericTable': string;
  'striped': string;
  'wrapper': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
