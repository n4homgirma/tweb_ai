export type Styles = {
  'datePicker': string;
  'day': string;
  'month': string;
  'monthMenu': string;
  'popup': string;
  'popupBody': string;
  'privacyInfo': string;
  'privacyInfoLink': string;
  'year': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
