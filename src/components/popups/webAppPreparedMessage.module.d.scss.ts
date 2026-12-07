export type Styles = {
  'bubble': string;
  'bubbles': string;
  'bubblesContent': string;
  'popup': string;
  'text': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
