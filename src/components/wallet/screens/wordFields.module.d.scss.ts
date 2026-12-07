export type Styles = {
  'bubble': string;
  'bubbleVisible': string;
  'field': string;
  'fieldFilled': string;
  'fieldMismatched': string;
  'grid': string;
  'gridColumns': string;
  'gridShort': string;
  'input': string;
  'item': string;
  'itemInvalid': string;
  'itemMatch': string;
  'items': string;
  'itemSelected': string;
  'number': string;
  'paste': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
