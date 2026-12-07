export type Styles = {
  'active': string;
  'body': string;
  'container': string;
  'header': string;
  'hidden': string;
  'hint': string;
  'hintClickable': string;
  'list': string;
  'popup': string;
  'preview': string;
  'row': string;
  'scrollable': string;
  'search': string;
  'sort': string;
  'sortArrow': string;
  'strip': string;
  'stripItem': string;
  'stripMedia': string;
  'stripViews': string;
  'stub': string;
  'stubButton': string;
  'stubText': string;
  'stubTitle': string;
  'tabs': string;
  'title': string;
  'withPreview': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
