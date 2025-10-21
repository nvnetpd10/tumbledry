/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { UserCreateInput, AccountErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: CUSTOMERUPDATE
// ====================================================

export interface CUSTOMERUPDATE_customerUpdate_accountErrors {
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
  /**
   * The error code.
   */
  code: AccountErrorCode;
}

export interface CUSTOMERUPDATE_customerUpdate_user {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface CUSTOMERUPDATE_customerUpdate {
  __typename: "CustomerUpdate";
  accountErrors: CUSTOMERUPDATE_customerUpdate_accountErrors[];
  user: CUSTOMERUPDATE_customerUpdate_user | null;
}

export interface CUSTOMERUPDATE {
  /**
   * Updates an existing customer.
   */
  customerUpdate: CUSTOMERUPDATE_customerUpdate | null;
}

export interface CUSTOMERUPDATEVariables {
  id: string;
  input: UserCreateInput;
}
