export type Styles = {
  'button': string;
  'buttonContainer': string;
  'emailPattern': string;
  'error': string;
  'footer': string;
  'input': string;
  'onCard': string;
  'onTab': string;
  'page': string;
  'secondaryButton': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
