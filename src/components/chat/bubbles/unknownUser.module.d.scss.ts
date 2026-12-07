export type Styles = {
  'bubble': string;
  'commonChats': string;
  'commonChatsArrow': string;
  'footer': string;
  'footerIcon': string;
  'head': string;
  'notAContact': string;
  'peerTitle': string;
  'phoneCountry': string;
  'spacerBottom': string;
  'spacerTop': string;
  'table': string;
  'tableLeft': string;
  'tableRight': string;
  'text': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
