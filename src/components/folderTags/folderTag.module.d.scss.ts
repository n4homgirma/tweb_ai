export type Styles = {
  'color0': string;
  'color1': string;
  'color2': string;
  'color3': string;
  'color4': string;
  'color5': string;
  'color6': string;
  'dot': string;
  'tag': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
