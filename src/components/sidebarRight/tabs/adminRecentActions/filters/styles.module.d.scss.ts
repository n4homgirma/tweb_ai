export type Styles = {
  'Card': string;
  'Container': string;
  'ContainerBackdropExtension': string;
  'ContainerBackdropFill': string;
  'ContainerEnter': string;
  'ContainerEnterActive': string;
  'ContainerExitActive': string;
  'ContainerExitTo': string;
  'hideThumb': string;
  'Overlay': string;
  'TopLevelCheckbox': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
