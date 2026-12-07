export type Styles = {
  'avatars': string;
  'collapsed': string;
  'media': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
