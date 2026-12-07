export type Styles = {
  'Option': string;
  'Overlay': string;
  'Select': string;
  'SelectClip': string;
  'selected': string;
  'Value': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
