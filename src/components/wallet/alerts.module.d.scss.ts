export type Styles = {
  'error': string;
  'loading': string;
  'plate': string;
  'plateCenter': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
