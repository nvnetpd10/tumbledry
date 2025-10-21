/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { AccountErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: farzioneTokenCreate
// ====================================================

export interface farzioneTokenCreate_farzioneTokenCreate_accountErrors {
  __typename: "AccountError";
  /**
   * The error code.
   */
  code: AccountErrorCode;
  /**
   * The error message.
   */
  message: string | null;
  /**
   * Name of a field that caused the error. A value of `null` indicates that the
   * error isn't associated with a particular field.
   */
  field: string | null;
}

export interface farzioneTokenCreate_farzioneTokenCreate {
  __typename: "CreateFarzioneToken";
  /**
   * JWT token, required to authenticate.
   */
  token: string | null;
  accountErrors: farzioneTokenCreate_farzioneTokenCreate_accountErrors[];
}

export interface farzioneTokenCreate {
  /**
   * Create JWT token for switiching to multiple clients.
   */
  farzioneTokenCreate: farzioneTokenCreate_farzioneTokenCreate | null;
}

export interface farzioneTokenCreateVariables {
  email: string;
  client?: number | null;
}
