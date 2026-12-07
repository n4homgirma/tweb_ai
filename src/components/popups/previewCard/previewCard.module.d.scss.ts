export type Styles = {
  'clickable': string;
  'collapsed': string;
  'collapsible': string;
  'copyButton': string;
  'divider': string;
  'emojifyCheckbox': string;
  'error': string;
  'hasTransition': string;
  'hidden': string;
  'nonInteractive': string;
  'originalArrow': string;
  'originalArrowIcon': string;
  'originalCheckbox': string;
  'originalContent': string;
  'originalFakeHeight': string;
  'originalHeader': string;
  'originalOverlay': string;
  'resultContent': string;
  'resultHeader': string;
  'resultLanguage': string;
  'resultSkeleton': string;
  'resultTitle': string;
  'resultTitleWrapper': string;
  'richTextScrollable': string;
  'richTextScrollableContent': string;
  'toggled': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
