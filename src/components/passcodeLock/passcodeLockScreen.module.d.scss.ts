export type Styles = {
  'Card': string;
  'Container': string;
  'Description': string;
  'Input': string;
  'LogoutButton': string;
  'SubmitButton': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
