export type Styles = {
  'header': string;
  'inviteLink': string;
  'inviteLinkLast': string;
  'joinLine': string;
  'popup': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
