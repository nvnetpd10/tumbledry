/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: CreateProductCsv
// ====================================================

export interface CreateProductCsv_createProductCsv_errors {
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

export interface CreateProductCsv_createProductCsv {
  __typename: "CreateProductCSV";
  /**
   * Success message
   */
  message: string | null;
  /**
   * List of errors that occurred executing the mutation.
   */
  errors: CreateProductCsv_createProductCsv_errors[];
}

export interface CreateProductCsv {
  /**
   * Create Product.
   */
  createProductCsv: CreateProductCsv_createProductCsv | null;
}

export interface CreateProductCsvVariables {
  csv: any;
}
