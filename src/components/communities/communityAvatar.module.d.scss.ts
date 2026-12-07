export type Styles = {
  'Avatar': string;
  'Container': string;
  'Decoration': string;
  'EditorControl': string;
  'EditorFrame': string;
  'EditorPlaceholder': string;
  'Preview': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
