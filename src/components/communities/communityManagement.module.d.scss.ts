export type Styles = {
  'bulkAction': string;
  'bulkActionsScrollable': string;
  'bulkActionUppercase': string;
  'captionAction': string;
  'danger': string;
  'empty': string;
  'loadMoreSentinel': string;
  'requestAction': string;
  'requestActions': string;
  'requestAvatarMedia': string;
  'requestMetadata': string;
  'requestMetadataIcon': string;
  'requestMetadataPill': string;
  'retryAction': string;
  'root': string;
  'stickyBulkActions': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
