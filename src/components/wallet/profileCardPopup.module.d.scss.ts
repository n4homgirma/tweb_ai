export type Styles = {
  'backdrop': string;
  'caption': string;
  'card': string;
  'container': string;
  'flying': string;
  'plane': string;
  'popup': string;
  'send': string;
  'settled': string;
  'slot': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
