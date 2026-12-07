export type Styles = {
  'grid': string;
  'image': string;
  'item': string;
  'kind': string;
  'name': string;
  'number': string;
  'placeholder': string;
  'text': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
