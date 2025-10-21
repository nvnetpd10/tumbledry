/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: RequestEmailVerification
// ====================================================

export interface RequestEmailVerification_requestEmailVerification_accountErrors {
  __typename: "AccountError";
  /**
   * The error message.
   */
  message: string | null;
}

export interface RequestEmailVerification_requestEmailVerification {
  __typename: "RequestEmailVerification";
  /**
   * message 
   */
  msg: string | null;
  accountErrors: RequestEmailVerification_requestEmailVerification_accountErrors[];
}

export interface RequestEmailVerification {
  /**
   * Sends an email with the email verification link.
   */
  requestEmailVerification: RequestEmailVerification_requestEmailVerification | null;
}

export interface RequestEmailVerificationVariables {
  email: string;
  redirectUrl: string;
}
