/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { DropOffStatus, DropOffErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: CreateDropOff
// ====================================================

export interface CreateDropOff_dropOffCreate_errors {
  __typename: "Error";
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

export interface CreateDropOff_dropOffCreate_dropOff {
  __typename: "DropOffType";
  /**
   * The ID of the object.
   */
  id: string;
  createdOn: any;
  updatedAt: any;
  status: DropOffStatus;
  dropOffDate: any | null;
}

export interface CreateDropOff_dropOffCreate_dropOffErrors {
  __typename: "DropOffError";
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
  code: DropOffErrorCode;
}

export interface CreateDropOff_dropOffCreate {
  __typename: "DropOffCreate";
  /**
   * List of errors that occurred executing the mutation.
   */
  errors: CreateDropOff_dropOffCreate_errors[];
  dropOff: CreateDropOff_dropOffCreate_dropOff | null;
  dropOffErrors: CreateDropOff_dropOffCreate_dropOffErrors[];
}

export interface CreateDropOff {
  /**
   * Create a DropOff.
   */
  dropOffCreate: CreateDropOff_dropOffCreate | null;
}

export interface CreateDropOffVariables {
  order: string;
  runner?: string | null;
  dropOffDate?: any | null;
}
