export type Styles = {
  'container': string;
  'spinner': string;
  'transcribe-button-spinner-animation': string;
  'transcribe-button-spinner-length-animation': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
