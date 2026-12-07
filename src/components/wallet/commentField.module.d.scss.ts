export type Styles = {
  'counter': string;
  'counting': string;
  'field': string;
  'input': string;
  'lock': string;
  'locked': string;
  'over': string;
  'withLock': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
