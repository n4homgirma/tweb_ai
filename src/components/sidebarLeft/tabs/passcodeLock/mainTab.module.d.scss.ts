export type Styles = {
  'collapsed': string;
  'FirstSection': string;
  'Hint': string;
  'MainDescription': string;
  'Row': string;
  'ShortcutBuilderRow': string;
  'ShortcutBuilderRowChild': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
