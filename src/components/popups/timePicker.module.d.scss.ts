export type Styles = {
  'hint': string;
  'inputs': string;
  'separator': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
