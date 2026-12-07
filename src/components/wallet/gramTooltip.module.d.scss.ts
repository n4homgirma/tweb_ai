export type Styles = {
  'arrow': string;
  'bubble': string;
  'tooltip': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
