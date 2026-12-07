export type Styles = {
  'addTaskButton': string;
  'item': string;
  'itemFirst': string;
  'itemLast': string;
  'itemRemoveButton': string;
  'popup': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
