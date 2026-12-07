export type Styles = {
  'badge': string;
  'badgeBackground': string;
  'badgeHand': string;
  'badgeRing': string;
  'gem': string;
  'hand': string;
  'hand-spin': string;
  'hour': string;
  'lifted': string;
  'minute': string;
  'overlay': string;
  'plate': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
