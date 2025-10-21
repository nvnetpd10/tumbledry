/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: UpdateProductsMetadataCsv
// ====================================================

export interface UpdateProductsMetadataCsv_updateProductsMetadataCsv_errors {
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

export interface UpdateProductsMetadataCsv_updateProductsMetadataCsv {
  __typename: "UpdateProductsMetadataCSV";
  /**
   * Success message
   */
  message: string | null;
  /**
   * List of errors that occurred executing the mutation.
   */
  errors: UpdateProductsMetadataCsv_updateProductsMetadataCsv_errors[];
}

export interface UpdateProductsMetadataCsv {
  /**
   * Create Product.
   */
  updateProductsMetadataCsv: UpdateProductsMetadataCsv_updateProductsMetadataCsv | null;
}

export interface UpdateProductsMetadataCsvVariables {
  csv: any;
}
