export type Styles = {
  'chevron': string;
  'collection': string;
  'collectionLink': string;
  'collectionName': string;
  'header': string;
  'image': string;
  'lottie': string;
  'media': string;
  'sticker': string;
  'title': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
