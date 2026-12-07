export type Styles = {
  'Container': string;
  'KeyButton': string;
  'KeyButtonFirst': string;
  'KeyButtonLast': string;
  'KeysContainer': string;
  'PlusIcon': string;
  'selected': string;
  'TargetKey': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
