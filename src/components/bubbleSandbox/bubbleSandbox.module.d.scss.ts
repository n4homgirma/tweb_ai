export type Styles = {
  'action': string;
  'actions': string;
  'close': string;
  'collapsed': string;
  'customText': string;
  'dimension': string;
  'dimensionLabel': string;
  'header': string;
  'note': string;
  'option': string;
  'options': string;
  'panel': string;
  'picking': string;
  'report': string;
  'setting': string;
  'settingLabel': string;
  'target': string;
  'targetName': string;
  'title': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
