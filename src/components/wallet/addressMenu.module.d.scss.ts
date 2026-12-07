export type Styles = {
  'gap': string;
  'note': string;
  'owner': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
