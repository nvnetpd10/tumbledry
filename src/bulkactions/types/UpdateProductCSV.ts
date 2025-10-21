/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: UpdateProductCSV
// ====================================================

export interface UpdateProductCSV_updateProductCsv_errors {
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

export interface UpdateProductCSV_updateProductCsv {
  __typename: "UpdateProductCSV";
  /**
   * Success message
   */
  message: string | null;
  /**
   * List of errors that occurred executing the mutation.
   */
  errors: UpdateProductCSV_updateProductCsv_errors[];
}

export interface UpdateProductCSV {
  /**
   * Update Product Attributes.
   */
  updateProductCsv: UpdateProductCSV_updateProductCsv | null;
}

export interface UpdateProductCSVVariables {
  csv_file: any;
}
