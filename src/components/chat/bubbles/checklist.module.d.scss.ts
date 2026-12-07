export type Styles = {
  'checkboxChecked': string;
  'completed': string;
  'confetti': string;
  'item': string;
  'itemCheckbox': string;
  'itemCompleted': string;
  'itemCompletedBy': string;
  'itemIcon': string;
  'itemIconDot': string;
  'itemReadonly': string;
  'itemTitle': string;
  'itemTitleText': string;
  'list': string;
  'subtitle': string;
  'title': string;
  'wrap': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
