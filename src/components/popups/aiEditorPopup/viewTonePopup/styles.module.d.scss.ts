export type Styles = {
  'anotherExampleButton': string;
  'comparison': string;
  'comparisonContent': string;
  'comparisonContentSkeleton': string;
  'comparisonContentSkeletonWrapper': string;
  'comparisonDivider': string;
  'comparisonHeader': string;
  'description': string;
  'emoji': string;
  'emojiButton': string;
  'header': string;
  'note': string;
  'popupBody': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
