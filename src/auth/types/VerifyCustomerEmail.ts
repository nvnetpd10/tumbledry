/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: VerifyCustomerEmail
// ====================================================

export interface VerifyCustomerEmail_verifyCustomerEmail_accountError {
  __typename: "AccountError";
  /**
   * The error message.
   */
  message: string | null;
}

export interface VerifyCustomerEmail_verifyCustomerEmail {
  __typename: "VerifyCustomerEmail";
  /**
   * message 
   */
  msg: string | null;
  accountError: VerifyCustomerEmail_verifyCustomerEmail_accountError[];
}

export interface VerifyCustomerEmail {
  /**
   * Verify email
   */
  verifyCustomerEmail: VerifyCustomerEmail_verifyCustomerEmail | null;
}

export interface VerifyCustomerEmailVariables {
  email: string;
  token: string;
}
