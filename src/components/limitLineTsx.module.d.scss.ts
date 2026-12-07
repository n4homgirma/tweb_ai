export type Styles = {
  'active': string;
  'container': string;
  'hasHint': string;
  'hint': string;
  'hintIcon': string;
  'hintTail': string;
  'hintTailContainer': string;
  'justIcon': string;
  'line': string;
  'lineFilled': string;
  'linePart': string;
  'reverse': string;
  'slider': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
