/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: RequestOtpAdmin
// ====================================================

export interface RequestOtpAdmin_requestOtpAdmin_accountErrors {
  __typename: "AccountError";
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

export interface RequestOtpAdmin_requestOtpAdmin {
  __typename: "RequestOTPAdmin";
  /**
   * Success messsage signifying an OTP has been sent 
   */
  message: string | null;
  accountErrors: RequestOtpAdmin_requestOtpAdmin_accountErrors[];
}

export interface RequestOtpAdmin {
  /**
   * Create JWT token.
   */
  requestOtpAdmin: RequestOtpAdmin_requestOtpAdmin | null;
}

export interface RequestOtpAdminVariables {
  email: string;
  password: string;
  storeCode?: string | null;
}
