export type Styles = {
  'linkInfoLink': string;
  'popup': string;
  'popupBody': string;
  'statusError': string;
  'statusLoading': string;
  'statusSuccess': string;
  'usernameField': string;
  'usernameFieldHiddenPrefix': string;
  'usernameInput': string;
  'usernameOverlay': string;
  'usernameOverlayPrefix': string;
  'usernameOverlaySuffix': string;
  'usernameOverlayValue': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
