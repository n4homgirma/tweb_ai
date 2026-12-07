export type Styles = {
  'container': string;
  'inviteLinkContainer': string;
  'openLinkBody': string;
  'popup': string;
  'webPagePreview': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
