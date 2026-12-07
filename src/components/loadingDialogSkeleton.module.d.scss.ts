export type Styles = {
  'Avatar': string;
  'Container': string;
  'Content': string;
  'noAvatar': string;
  'shimmer': string;
  'size64': string;
  'size72': string;
  'Subtitle': string;
  'Title': string;
  'TitleLeft': string;
  'TitleRight': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
