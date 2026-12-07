export type Styles = {
  'coordinates': string;
  'currentLocation': string;
  'fields': string;
  'image': string;
  'photo': string;
  'picker': string;
  'pin': string;
  'popup': string;
  'preview': string;
  'previewDragging': string;
  'zoomControls': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
