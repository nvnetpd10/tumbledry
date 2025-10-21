/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { PickUpCreateInput, PickUpStatus } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: pickUpUpdate
// ====================================================

export interface pickUpUpdate_pickUpUpdate_pickUpErrors {
  __typename: "PickUpError";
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

export interface pickUpUpdate_pickUpUpdate_pickUp_runner {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface pickUpUpdate_pickUpUpdate_pickUp_customer {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
}

export interface pickUpUpdate_pickUpUpdate_pickUp {
  __typename: "PickUpType";
  /**
   * The ID of the object.
   */
  id: string;
  runner: pickUpUpdate_pickUpUpdate_pickUp_runner | null;
  status: PickUpStatus;
  isExpress: boolean;
  customer: pickUpUpdate_pickUpUpdate_pickUp_customer | null;
}

export interface pickUpUpdate_pickUpUpdate {
  __typename: "PickUpUpdate";
  pickUpErrors: pickUpUpdate_pickUpUpdate_pickUpErrors[];
  pickUp: pickUpUpdate_pickUpUpdate_pickUp | null;
}

export interface pickUpUpdate {
  /**
   * Update a PickUp.
   */
  pickUpUpdate: pickUpUpdate_pickUpUpdate | null;
}

export interface pickUpUpdateVariables {
  id: string;
  input?: PickUpCreateInput | null;
}
