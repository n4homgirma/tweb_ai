export type Styles = {
  'addCollection': string;
  'collectionContent': string;
  'collections': string;
  'contentWrapper': string;
  'empty': string;
  'emptySubtitle': string;
  'emptyTitle': string;
  'grid': string;
  'hasCollections': string;
  'notify': string;
  'tab': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
