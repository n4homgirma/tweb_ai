export type Styles = {
  'Active': string;
  'Bench': string;
  'BenchActions': string;
  'BenchBest': string;
  'BenchBox': string;
  'BenchButton': string;
  'BenchDeaths': string;
  'BenchGroup': string;
  'BenchProgress': string;
  'BenchTable': string;
  'BenchTableWrap': string;
  'Bubble': string;
  'Caption': string;
  'ChatInput': string;
  'Column': string;
  'Empty': string;
  'Item': string;
  'Open': string;
  'Stage': string;
  'Time': string;
  'TimeInner': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
