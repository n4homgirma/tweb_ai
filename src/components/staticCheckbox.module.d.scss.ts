export type Styles = {
  'Background': string;
  'Border': string;
  'Check': string;
  'Checkbox': string;
  'checked': string;
  'is-safari': string;
  'round': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
