export type Styles = {
  'ArrowIcon': string;
  'center': string;
  'Container': string;
  'floating': string;
  'hidden': string;
  'PeerTitle': string;
  'Separator': string;
  'SeparatorLeft': string;
  'SeparatorRight': string;
  'ServiceMsg': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
