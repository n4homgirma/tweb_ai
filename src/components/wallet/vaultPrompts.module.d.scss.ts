export type Styles = {
  'fields': string;
  'popup': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
