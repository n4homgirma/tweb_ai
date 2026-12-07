export type Styles = {
  'adminsOnly': string;
  'body': string;
  'footer': string;
  'logo': string;
  'popup': string;
  'preview': string;
  'previews': string;
  'tag': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
