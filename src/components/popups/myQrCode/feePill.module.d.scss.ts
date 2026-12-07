export type Styles = {
  'away': string;
  'fill': string;
  'fillBurning': string;
  'freePill': string;
  'label': string;
  'pill': string;
  'place': string;
  'priceStar': string;
  'sparks': string;
  'subtitle': string;
  'time': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
