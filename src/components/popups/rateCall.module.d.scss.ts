export type Styles = {
  'body': string;
  'comment': string;
  'isFilled': string;
  'popup': string;
  'problems': string;
  'star': string;
  'starIcon': string;
  'starInput': string;
  'stars': string;
  'text': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
