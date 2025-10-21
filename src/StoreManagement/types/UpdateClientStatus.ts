/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { FarzicomClientDataInput, ClientStatus } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: UpdateClientStatus
// ====================================================

export interface UpdateClientStatus_clientUpdate_client {
  __typename: "Client";
  clientName: string | null;
  status: ClientStatus;
}

export interface UpdateClientStatus_clientUpdate_clientErrors {
  __typename: "ClientError";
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

export interface UpdateClientStatus_clientUpdate {
  __typename: "ClientStatusUpdate";
  /**
   * Client Status
   */
  client: UpdateClientStatus_clientUpdate_client | null;
  clientErrors: UpdateClientStatus_clientUpdate_clientErrors[];
}

export interface UpdateClientStatus {
  /**
   * update client status
   */
  clientUpdate: UpdateClientStatus_clientUpdate | null;
}

export interface UpdateClientStatusVariables {
  client: string;
  input: FarzicomClientDataInput;
}
