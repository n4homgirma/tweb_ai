export type Styles = {
  'header': string;
  'participants': string;
  'popup': string;
  'separator': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
