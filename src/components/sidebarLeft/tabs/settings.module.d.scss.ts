export type Styles = {
  'version': string;
  'versionOn': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
