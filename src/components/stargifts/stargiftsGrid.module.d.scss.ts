export type Styles = {
  'badgePremium': string;
  'badgeResale': string;
  'badgeSoldout': string;
  'badgeUnique': string;
  'checkbox': string;
  'grid': string;
  'gridItem': string;
  'itemBackdrop': string;
  'itemFrom': string;
  'itemFromAnonymous': string;
  'itemLock': string;
  'itemPin': string;
  'itemPremium': string;
  'itemPremiumBackground': string;
  'itemPrice': string;
  'itemSticker': string;
  'itemUnsaved': string;
  'tonIcon': string;
  'viewList': string;
  'viewProfile': string;
  'viewResale': string;
  'viewTransfer': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
