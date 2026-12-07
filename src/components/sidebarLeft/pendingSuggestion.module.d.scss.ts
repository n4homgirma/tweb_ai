export type Styles = {
  'close': string;
  'connectionReview': string;
  'connectionReviewActions': string;
  'connectionReviewButton': string;
  'connectionReviewReject': string;
  'connectionReviewText': string;
  'connectionReviewTitle': string;
  'danger': string;
  'secondary': string;
  'suggestion': string;
  'suggestionContainer': string;
  'suggestionSubtitle': string;
  'suggestionTitle': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
