export type Styles = {
  'canvas': string;
  'halo': string;
  'haloSmall': string;
  'wrap': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
