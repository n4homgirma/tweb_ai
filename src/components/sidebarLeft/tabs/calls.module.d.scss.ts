export type Styles = {
  'arrow': string;
  'empty': string;
  'emptyDescription': string;
  'emptyTitle': string;
  'list': string;
  'missed': string;
  'out': string;
  'status': string;
  'text': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
