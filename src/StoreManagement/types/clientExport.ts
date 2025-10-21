/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ExportClientsInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: clientExport
// ====================================================

export interface clientExport_clientExport_exportFile {
  __typename: "ExportFile";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * The URL of field to download.
   */
  url: string | null;
}

export interface clientExport_clientExport {
  __typename: "ExportClients";
  /**
   * The newly created export file job which is responsible for client data.
   */
  exportFile: clientExport_clientExport_exportFile | null;
}

export interface clientExport {
  /**
   * Export client to csv file.
   */
  clientExport: clientExport_clientExport | null;
}

export interface clientExportVariables {
  input: ExportClientsInput;
}
