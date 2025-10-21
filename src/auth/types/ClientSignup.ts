/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ClientSignUpInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: ClientSignup
// ====================================================

export interface ClientSignup_clientSignup_client {
  __typename: "Client";
  /**
   * The ID of the object.
   */
  id: string;
  storeUrl: string | null;
  clientUuid: string | null;
  clientFeatures: (string | null)[] | null;
  fullyOnBoarded: boolean | null;
}

export interface ClientSignup_clientSignup_user {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  /**
   * external userId of the user 
   */
  externalUserId: string | null;
  /**
   * Wallet balance of the user.
   */
  walletBalance: any | null;
}

export interface ClientSignup_clientSignup_clientErrors {
  __typename: "ClientError";
  /**
   * The error message.
   */
  message: string | null;
}

export interface ClientSignup_clientSignup {
  __typename: "ClientSignup";
  /**
   * A client instance.
   */
  client: ClientSignup_clientSignup_client | null;
  /**
   * A user instance.
   */
  user: ClientSignup_clientSignup_user | null;
  clientErrors: ClientSignup_clientSignup_clientErrors[];
}

export interface ClientSignup {
  /**
   * Create a new client
   */
  clientSignup: ClientSignup_clientSignup | null;
}

export interface ClientSignupVariables {
  input: ClientSignUpInput;
}
