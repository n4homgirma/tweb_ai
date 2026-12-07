export type Styles = {
  'Button': string;
  'Frame': string;
  'IsFixedHeight': string;
  'IsPreview': string;
  'IsStarting': string;
  'IsWaiting': string;
  'Placeholder': string;
  'PlaceholderIcon': string;
  'PlaceholderText': string;
  'PlaceholderTitle': string;
  'Preloader': string;
  'Slot': string;
  'Widget': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
