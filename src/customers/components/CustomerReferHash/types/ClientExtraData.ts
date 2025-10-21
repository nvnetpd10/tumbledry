/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: ClientExtraData
// ====================================================

export interface ClientExtraData_clientExtraData {
  __typename: "ClientExtraDataType";
  /**
   * The ID of the object.
   */
  id: string;
  key: string;
  value: string | null;
}

export interface ClientExtraData {
  /**
   * Look up a ClientExtraData ID.
   */
  clientExtraData: (ClientExtraData_clientExtraData | null)[] | null;
}

export interface ClientExtraDataVariables {
  id: string;
  key?: string | null;
}
