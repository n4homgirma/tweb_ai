export type Styles = {
  'Button': string;
  'Footer': string;
  'Scrollable': string;
  'Search': string;
  'SectionTitle': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
