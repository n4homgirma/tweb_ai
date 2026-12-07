export type Styles = {
  'aura': string;
  'flight': string;
  'head': string;
  'layer': string;
  'orbit': string;
  'plane': string;
  'reflected': string;
  'shake': string;
  'streak': string;
  'tail': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
