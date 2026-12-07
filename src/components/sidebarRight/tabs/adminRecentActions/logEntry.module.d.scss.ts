export type Styles = {
  'Container': string;
  'Date': string;
  'ExpandableContent': string;
  'ExpandableContentSpace': string;
  'ExpandableContentTitle': string;
  'ExpandableContentWrapper': string;
  'Group': string;
  'Header': string;
  'Icon': string;
  'Message': string;
  'NameRow': string;
  'PeerTitle': string;
  'PeerTitleText': string;
  'PeerTitleTextClickArea': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
