export type Styles = {
  'changed': string;
  'Container': string;
  'container-fade-in': string;
  'CroppedTime': string;
  'Cropper': string;
  'CropperBg': string;
  'CropperBgLeft': string;
  'CropperBgRight': string;
  'CropperHandle': string;
  'CropperHandleLeft': string;
  'CropperHandleRight': string;
  'CropperHorizontalBorder': string;
  'disabled': string;
  'dragging': string;
  'FrameFade': string;
  'Frames': string;
  'ghost': string;
  'hidden': string;
  'IconButton': string;
  'InnerContainer': string;
  'MuteButton': string;
  'muted': string;
  'paused': string;
  'PausePlaySvg': string;
  'PausePlaySvgPauseLeft': string;
  'PausePlaySvgPauseRight': string;
  'PausePlaySvgPlay': string;
  'PlayButton': string;
  'PlayButtonInner': string;
  'ThumbnailMark': string;
  'ThumbnailTrack': string;
  'TimeStick': string;
  'visible': string;
  'withTransition': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
