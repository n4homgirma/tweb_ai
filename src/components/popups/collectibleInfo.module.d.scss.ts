export type Styles = {
  'body': string;
  'entity': string;
  'header': string;
  'icon': string;
  'owner': string;
  'popup': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
