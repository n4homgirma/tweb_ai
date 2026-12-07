export type Styles = {
  'Button': string;
  'Tooltip': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
