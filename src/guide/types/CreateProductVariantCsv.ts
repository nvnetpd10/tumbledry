/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: CreateProductVariantCsv
// ====================================================

export interface CreateProductVariantCsv_createProductVariantCsv_errors {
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

export interface CreateProductVariantCsv_createProductVariantCsv {
  __typename: "CreateProductVariantCSV";
  /**
   * Success message
   */
  message: string | null;
  /**
   * List of errors that occurred executing the mutation.
   */
  errors: CreateProductVariantCsv_createProductVariantCsv_errors[];
}

export interface CreateProductVariantCsv {
  /**
   * Create Product.
   */
  createProductVariantCsv: CreateProductVariantCsv_createProductVariantCsv | null;
}

export interface CreateProductVariantCsvVariables {
  csv: any;
}
