export type Styles = {
  'container': string;
  'content': string;
  'photo': string;
  'photoWrap': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
