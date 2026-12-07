export type Styles = {
  'page': string;
  'popup': string;
  'popupFooter': string;
  'slider': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
