export type Styles = {
  'Caption': string;
  'center': string;
  'Container': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
