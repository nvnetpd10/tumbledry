/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { AccountErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: CUSTOMERREGISTER
// ====================================================

export interface CUSTOMERREGISTER_customerRegister_user {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface CUSTOMERREGISTER_customerRegister_accountErrors {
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

export interface CUSTOMERREGISTER_customerRegister {
  __typename: "CustomerRegister";
  message: string | null;
  user: CUSTOMERREGISTER_customerRegister_user | null;
  accountErrors: CUSTOMERREGISTER_customerRegister_accountErrors[];
}

export interface CUSTOMERREGISTER {
  /**
   * Register a new customer using phone.
   */
  customerRegister: CUSTOMERREGISTER_customerRegister | null;
}

export interface CUSTOMERREGISTERVariables {
  email?: string | null;
  phone: string;
}
