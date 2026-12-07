export type Styles = {
  'bar': string;
  'close': string;
  'collapsedIcon': string;
  'container': string;
  'icon': string;
  'title': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
