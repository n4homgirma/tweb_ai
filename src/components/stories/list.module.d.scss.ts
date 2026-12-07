export type Styles = {
  'isMasked': string;
  'isRead': string;
  'List': string;
  'ListContainer': string;
  'ListItem': string;
  'ListItemName': string;
  'skipAnimation': string;
  'space-evenly': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
