/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { UserCreateInput, AccountErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: CUSTOMERCREATE
// ====================================================

export interface CUSTOMERCREATE_customerCreate_accountErrors {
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

export interface CUSTOMERCREATE_customerCreate_user {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface CUSTOMERCREATE_customerCreate {
  __typename: "CustomerCreate";
  accountErrors: CUSTOMERCREATE_customerCreate_accountErrors[];
  user: CUSTOMERCREATE_customerCreate_user | null;
}

export interface CUSTOMERCREATE {
  /**
   * Creates a new customer.
   */
  customerCreate: CUSTOMERCREATE_customerCreate | null;
}

export interface CUSTOMERCREATEVariables {
  input: UserCreateInput;
}
