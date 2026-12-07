export type Styles = {
  'buy': string;
  'buyContent': string;
  'buyIcon': string;
  'buyOpening': string;
  'buySpinner': string;
  'card': string;
  'check': string;
  'close': string;
  'copied': string;
  'face': string;
  'flip': string;
  'flipping': string;
  'gem': string;
  'gemCanvas': string;
  'gemFlat': string;
  'gemHit': string;
  'grid': string;
  'groupOdd': string;
  'pill': string;
  'pillIcon': string;
  'qr': string;
  'qrCanvas': string;
  'ring': string;
  'root': string;
  'shade': string;
  'small': string;
  'stage': string;
  'text': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
