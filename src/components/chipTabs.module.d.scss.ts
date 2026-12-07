export type Styles = {
  'active': string;
  'animate': string;
  'center': string;
  'chip': string;
  'chosen': string;
  'container': string;
  'primary': string;
  'secondary': string;
  'surface': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
