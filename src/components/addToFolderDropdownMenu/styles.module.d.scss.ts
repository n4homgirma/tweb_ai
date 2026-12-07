export type Styles = {
  'Char': string;
  'Container': string;
  'EmptySearchTip': string;
  'end': string;
  'Hidden': string;
  'Input': string;
  'Item': string;
  'ItemIcon': string;
  'ItemIconCheck': string;
  'ItemLabel': string;
  'ItemLabelEnter': string;
  'ItemLabelText': string;
  'Label': string;
  'LabelText': string;
  'middle': string;
  'mobile': string;
  'Scrollable': string;
  'ScrollableContainer': string;
  'selected': string;
  'single': string;
  'start': string;
  'withScrollable': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
