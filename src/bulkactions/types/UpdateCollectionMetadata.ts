/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: UpdateCollectionMetadata
// ====================================================

export interface UpdateCollectionMetadata_updateCollectionMetadata_errors {
  __typename: "Error";
  /**
   * Name of a field that caused the error. A value of `null` indicates that the
   * error isn't associated with a particular field.
   */
  field: string | null;
  /**
   * The error message.
   */
  message: string | null;
}

export interface UpdateCollectionMetadata_updateCollectionMetadata {
  __typename: "UpdateCollectionMetadata";
  /**
   * Success message
   */
  message: string | null;
  /**
   * List of errors that occurred executing the mutation.
   */
  errors: UpdateCollectionMetadata_updateCollectionMetadata_errors[];
}

export interface UpdateCollectionMetadata {
  /**
   * Create Product.
   */
  updateCollectionMetadata: UpdateCollectionMetadata_updateCollectionMetadata | null;
}

export interface UpdateCollectionMetadataVariables {
  csv: any;
}
