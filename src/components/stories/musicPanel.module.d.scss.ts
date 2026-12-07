export type Styles = {
  'Icon': string;
  'Panel': string;
  'Separator': string;
  'Text': string;
  'Title': string;
  'Wrapper': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
