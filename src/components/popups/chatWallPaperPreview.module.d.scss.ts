export type Styles = {
  'forWhom': string;
  'messages': string;
  'night': string;
  'preview': string;
  'service': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
