export type Styles = {
  'active': string;
  'Browser': string;
  'BrowserBody': string;
  'BrowserCatalogue': string;
  'BrowserCatalogueList': string;
  'BrowserCatalogueSearch': string;
  'BrowserGameBody': string;
  'BrowserGameIframe': string;
  'BrowserHeader': string;
  'BrowserHeaderButton': string;
  'BrowserHeaderCollapsedTitle': string;
  'BrowserHeaderNewButton': string;
  'BrowserHeaderSelector': string;
  'BrowserHeaderSelectorTail': string;
  'BrowserHeaderTab': string;
  'BrowserHeaderTabClose': string;
  'BrowserHeaderTabHover': string;
  'BrowserHeaderTabIcon': string;
  'BrowserHeaderTabIconInner': string;
  'BrowserHeaderTabMask': string;
  'BrowserHeaderTabMore': string;
  'BrowserHeaderTabs': string;
  'BrowserHeaderTabsScrollable': string;
  'BrowserHeaderTabTitle': string;
  'BrowserPage': string;
  'collapsed': string;
  'first': string;
  'folded': string;
  'left': string;
  'noMovable': string;
  'right': string;
  'ScaleMenu': string;
  'ScaleMenuBigger': string;
  'ScaleMenuScale': string;
  'ScaleMenuSmaller': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
