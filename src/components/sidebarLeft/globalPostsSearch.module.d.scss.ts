export type Styles = {
  'button': string;
  'buttonPaidSearch': string;
  'description': string;
  'footer': string;
  'placeholder': string;
  'remainingUntilReset': string;
  'searchQuery': string;
  'title': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
