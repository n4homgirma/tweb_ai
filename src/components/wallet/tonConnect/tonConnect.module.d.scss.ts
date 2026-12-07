export type Styles = {
  'actionAmount': string;
  'actionFailed': string;
  'actionIncoming': string;
  'amount': string;
  'amountFraction': string;
  'amountHeader': string;
  'amountSuffix': string;
  'blind': string;
  'blindTitle': string;
  'body': string;
  'caption': string;
  'card': string;
  'data': string;
  'dataTitle': string;
  'domain': string;
  'empty': string;
  'error': string;
  'fee': string;
  'footer': string;
  'icon': string;
  'iconImage': string;
  'iconLetter': string;
  'iconLoading': string;
  'popup': string;
  'recipient': string;
  'rowIcon': string;
  'section': string;
  'text': string;
  'warning': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
