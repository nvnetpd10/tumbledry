/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: UploadCollectionidCsv
// ====================================================

export interface UploadCollectionidCsv_uploadCollectionidCsv_collectionUpdateErrors {
  __typename: "UploadCollectionIDError";
  /**
   * The error message.
   */
  message: string | null;
}

export interface UploadCollectionidCsv_uploadCollectionidCsv_errors {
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

export interface UploadCollectionidCsv_uploadCollectionidCsv {
  __typename: "UploadCollectionIDCSV";
  /**
   * Success message
   */
  message: string | null;
  collectionUpdateErrors: UploadCollectionidCsv_uploadCollectionidCsv_collectionUpdateErrors[];
  /**
   * List of errors that occurred executing the mutation.
   */
  errors: UploadCollectionidCsv_uploadCollectionidCsv_errors[];
}

export interface UploadCollectionidCsv {
  /**
   * Upload Collection ID CSV
   */
  uploadCollectionidCsv: UploadCollectionidCsv_uploadCollectionidCsv | null;
}

export interface UploadCollectionidCsvVariables {
  csv_file: any;
}
