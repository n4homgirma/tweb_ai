export type Styles = {
  'popup': string;
  'result': string;
  'styleActive': string;
  'styles': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
