export type Styles = {
  'popup': string;
  'preview': string;
  'previewContent': string;
  'previewContentEmpty': string;
  'previewLabel': string;
  'previewSection': string;
  'separateLine': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
