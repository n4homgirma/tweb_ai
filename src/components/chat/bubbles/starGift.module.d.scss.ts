export type Styles = {
  'backdrop': string;
  'badge': string;
  'bubble': string;
  'bubbleIsUnique': string;
  'from': string;
  'fromUser': string;
  'message': string;
  'sticker': string;
  'uniqueGiftInfo': string;
  'uniqueGiftPropName': string;
  'uniqueGiftProps': string;
  'uniqueGiftPropValue': string;
  'uniqueGiftTitle': string;
  'upgradeButton': string;
  'webPageBackdrop': string;
  'webPageBackdropCanvas': string;
  'webPageBox': string;
  'webPageSticker': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
