export type Styles = {
  'active': string;
  'BorderThick': string;
  'BorderThin': string;
  'clickable': string;
  'Container': string;
  'error': string;
  'first': string;
  'fixedHeight': string;
  'forceFocused': string;
  'hoverEnabled': string;
  'Input': string;
  'InputStub': string;
  'Label': string;
  'last': string;
  'lengthLeft': string;
  'minHeight': string;
  'noTransition': string;
  'SideContent': string;
  'solidBackground': string;
  'withEndButtonIcon': string;
  'withFixedIcon': string;
  'withLimit': string;
  'withStartButtonIcon': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
