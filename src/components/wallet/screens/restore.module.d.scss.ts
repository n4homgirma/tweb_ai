export type Styles = {
  'link': string;
  'tabs': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
