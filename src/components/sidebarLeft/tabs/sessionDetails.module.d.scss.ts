export type Styles = {
  'deviceIcon': string;
  'deviceName': string;
  'deviceValue': string;
  'heroHeader': string;
  'manageRow': string;
  'profileLink': string;
  'value': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
