/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { JobStatusEnum, ExportErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: EXPORTCUSTOMERS
// ====================================================

export interface EXPORTCUSTOMERS_exportCustomer_exportFile {
  __typename: "ExportFile";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * Job status.
   */
  status: JobStatusEnum;
}

export interface EXPORTCUSTOMERS_exportCustomer_exportErrors {
  __typename: "ExportError";
  /**
   * Name of a field that caused the error. A value of `null` indicates that the
   * error isn't associated with a particular field.
   */
  field: string | null;
  /**
   * The error message.
   */
  message: string | null;
  /**
   * The error code.
   */
  code: ExportErrorCode;
}

export interface EXPORTCUSTOMERS_exportCustomer {
  __typename: "ExportCustomers";
  /**
   * The newly created export file job which is responsible for export data.
   */
  exportFile: EXPORTCUSTOMERS_exportCustomer_exportFile | null;
  exportErrors: EXPORTCUSTOMERS_exportCustomer_exportErrors[];
}

export interface EXPORTCUSTOMERS {
  /**
   * Export customers to csv file.
   */
  exportCustomer: EXPORTCUSTOMERS_exportCustomer | null;
}

export interface EXPORTCUSTOMERSVariables {
  Ids?: string[] | null;
}
