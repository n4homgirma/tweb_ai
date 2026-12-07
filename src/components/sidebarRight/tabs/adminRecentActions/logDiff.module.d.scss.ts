export type Styles = {
  'added': string;
  'Block': string;
  'Border': string;
  'Container': string;
  'Content': string;
  'Line': string;
  'removed': string;
  'Separator': string;
  'Strip': string;
  'unroundedBottom': string;
  'unroundedLeft': string;
  'unroundedRight': string;
  'unroundedTop': string;
  'vertical': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
