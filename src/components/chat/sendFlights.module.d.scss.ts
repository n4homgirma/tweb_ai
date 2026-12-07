export type Styles = {
  'borrowed': string;
  'box': string;
  'bubble': string;
  'bubbleContent': string;
  'context': string;
  'fieldText': string;
  'fill': string;
  'flight': string;
  'hidden': string;
  'overlay': string;
  'overPanel': string;
  'quote': string;
  'round': string;
  'window': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
