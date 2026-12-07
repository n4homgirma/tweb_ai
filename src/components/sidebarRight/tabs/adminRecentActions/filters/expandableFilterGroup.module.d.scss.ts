export type Styles = {
  'Count': string;
  'CountArrow': string;
  'ExpandedItems': string;
  'Row': string;
  'RowCheckbox': string;
  'RowCheckboxClickArea': string;
  'RowCheckboxPassive': string;
  'RowCheckboxWrapper': string;
  'RowLabel': string;
  'RowOffset': string;
  'RowSeparator': string;
  'toggled': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
