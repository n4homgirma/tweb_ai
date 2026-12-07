export type Styles = {
  'Active': string;
  'Arrow': string;
  'ArrowIcon': string;
  'ArrowNext': string;
  'Dot': string;
  'Dots': string;
  'IsSingle': string;
  'IsSwiping': string;
  'Item': string;
  'Items': string;
  'NoArrows': string;
  'NoTransition': string;
  'Slideshow': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
