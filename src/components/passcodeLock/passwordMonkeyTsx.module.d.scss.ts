export type Styles = {
  'hidden': string;
  'MonkeyImage': string;
  'PasswordMonkey': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
