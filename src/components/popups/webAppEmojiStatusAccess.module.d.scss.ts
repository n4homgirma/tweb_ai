export type Styles = {
  'chip': string;
  'chipSticker': string;
  'forOffline': string;
  'popup': string;
  'switch': string;
  'text': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
