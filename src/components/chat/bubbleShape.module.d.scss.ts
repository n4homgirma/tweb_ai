export type Styles = {
  'clip': string;
  'part': string;
  'piece': string;
  'tail': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
