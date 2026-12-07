export type Styles = {
  'author': string;
  'authorName': string;
  'grid': string;
  'placeholder': string;
  'placeholderTitle': string;
  'sticker': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
