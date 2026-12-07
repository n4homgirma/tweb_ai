export type Styles = {
  'hold': string;
  'host': string;
  'layer': string;
  'moving': string;
  'second': string;
  'turn': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
