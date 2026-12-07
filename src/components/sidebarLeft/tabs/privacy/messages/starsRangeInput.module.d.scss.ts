export type Styles = {
  'Background': string;
  'Container': string;
  'InputWrapper': string;
  'Limit': string;
  'LimitLast': string;
  'Progress': string;
  'Row': string;
  'Thumb': string;
  'Value': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
