export type Styles = {
  'Blend': string;
  'CanvasCommon': string;
  'Container': string;
  'DarkPatternInvert': string;
  'GiftModel': string;
  'GradientCanvas': string;
  'IsImage': string;
  'IsPattern': string;
  'IsTinted': string;
  'Layer': string;
  'Slot': string;
  'SlotActive': string;
  'SlotCrossfadeBackwards': string;
  'SlotCrossfadeForwards': string;
  'SlotFade': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
