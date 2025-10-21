/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { AddressInput, ClientOnBoardInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: AddStore
// ====================================================

export interface AddStore_clientOnBoard_clientErrors {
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

export interface AddStore_clientOnBoard_client {
  __typename: "Client";
  clientName: string | null;
  clientUuid: string | null;
  /**
   * The ID of the object.
   */
  id: string;
  platform: string | null;
  storeUrl: string | null;
}

export interface AddStore_clientOnBoard {
  __typename: "ClientOnBoard";
  clientErrors: AddStore_clientOnBoard_clientErrors[];
  /**
   * A client instance.
   */
  client: AddStore_clientOnBoard_client | null;
}

export interface AddStore {
  /**
   * Create a new client by adding all details to client and clientextradata
   */
  clientOnBoard: AddStore_clientOnBoard | null;
}

export interface AddStoreVariables {
  storeAddress?: AddressInput | null;
  clientInput: ClientOnBoardInput;
}
