export type Styles = {
  'avatar': string;
  'bubble': string;
  'content': string;
  'isCropped': string;
  'line': string;
  'lines': string;
  'preview': string;
  'row': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
