export type Styles = {
  'linkAttachment': string;
  'linkAttachmentDim': string;
  'linkAttachmentIcon': string;
  'linkAttachmentPhoto': string;
  'videoAttachmentBadge': string;
  'videoAttachmentBadgeIcon': string;
  'videoAttachmentDim': string;
  'videoAttachmentVideo': string;
  'videoAttachmentWrapper': string;
  'videoCreatingOverlay': string;
  'videoCreatingPreview': string;
  'videoCreatingWrapper': string;
  'withPhoto': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
