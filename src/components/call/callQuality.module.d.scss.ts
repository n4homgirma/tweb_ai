export type Styles = {
  'bar': string;
  'bars': string;
  'batteryIcon': string;
  'isActive': string;
  'notice': string;
  'subtitle': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
