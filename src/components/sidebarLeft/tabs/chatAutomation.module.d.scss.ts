export type Styles = {
  'heroHeader': string;
  'recipientRow': string;
  'recipientSummary': string;
  'recipientSummaryIcon': string;
  'recipientSummaryText': string;
  'recipientTitle': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
