export type Styles = {
  'address': string;
  'amount': string;
  'body': string;
  'commentCut': string;
  'commentScroll': string;
  'commentText': string;
  'cover': string;
  'coverBusy': string;
  'feeFiat': string;
  'feeSkeleton': string;
  'gramInfo': string;
  'gramInfoLink': string;
  'incoming': string;
  'keyCircle': string;
  'menu': string;
  'outgoing': string;
  'pending': string;
  'popup': string;
  'sendTop': string;
  'status': string;
  'statusAlone': string;
  'statusDot': string;
  'statusFailed': string;
  'statusPending': string;
  'statusText': string;
  'suffix': string;
  'whole': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
