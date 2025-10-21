/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: AddBulkProductTagsCSV
// ====================================================

export interface AddBulkProductTagsCSV_addBulkTags_errors {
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

export interface AddBulkProductTagsCSV_addBulkTags {
  __typename: "AddBulkProductTagsCSV";
  /**
   * Success Message
   */
  message: string | null;
  /**
   * List of errors that occurred executing the mutation.
   */
  errors: AddBulkProductTagsCSV_addBulkTags_errors[];
}

export interface AddBulkProductTagsCSV {
  /**
   * Update Product Tags
   */
  addBulkTags: AddBulkProductTagsCSV_addBulkTags | null;
}

export interface AddBulkProductTagsCSVVariables {
  csv: any;
}
