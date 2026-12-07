export type Styles = {
  'blue': string;
  'clickable': string;
  'gold': string;
  'green': string;
  'rarity': string;
  'tooltip': string;
  'value': string;
  'violet': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
