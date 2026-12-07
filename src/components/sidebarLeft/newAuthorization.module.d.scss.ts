export type Styles = {
  'action': string;
  'actions': string;
  'container': string;
  'deny': string;
  'notice': string;
  'noticeContainer': string;
  'popup': string;
  'popupBody': string;
  'popupSticker': string;
  'subtitle': string;
  'title': string;
  'warning': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
