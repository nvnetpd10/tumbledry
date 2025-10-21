/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: UpdateProductvariantMetadata
// ====================================================

export interface UpdateProductvariantMetadata_updateProductvariantMetadata_errors {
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

export interface UpdateProductvariantMetadata_updateProductvariantMetadata {
  __typename: "UpdateProductvariantMetadata";
  /**
   * Success message
   */
  message: string | null;
  /**
   * List of errors that occurred executing the mutation.
   */
  errors: UpdateProductvariantMetadata_updateProductvariantMetadata_errors[];
}

export interface UpdateProductvariantMetadata {
  /**
   * Update ProductVariant metadata.
   */
  updateProductvariantMetadata: UpdateProductvariantMetadata_updateProductvariantMetadata | null;
}

export interface UpdateProductvariantMetadataVariables {
  csv: any;
}
