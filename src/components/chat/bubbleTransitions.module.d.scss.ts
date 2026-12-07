export type Styles = {
  'addonMorphing': string;
  'border': string;
  'borderGoing': string;
  'copy': string;
  'counterCopy': string;
  'counterRoll': string;
  'emoji': string;
  'ghost': string;
  'layer': string;
  'mark': string;
  'markGoing': string;
  'morphing': string;
  'over': string;
  'quoteMorphing': string;
  'reactionMorphing': string;
  'textCopy': string;
  'timeCopy': string;
  'under': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
