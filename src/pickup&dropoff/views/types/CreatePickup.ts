/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { AdditionalNotesInput, PickUpStatus, PickUpErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: CreatePickup
// ====================================================

export interface CreatePickup_pickUpCreate_errors {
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

export interface CreatePickup_pickUpCreate_pickUp {
  __typename: "PickUpType";
  /**
   * The ID of the object.
   */
  id: string;
  createdOn: any;
  updatedAt: any;
  status: PickUpStatus;
  isExpress: boolean;
}

export interface CreatePickup_pickUpCreate_pickUpErrors {
  __typename: "PickUpError";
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
  code: PickUpErrorCode;
}

export interface CreatePickup_pickUpCreate {
  __typename: "PickUpCreate";
  /**
   * List of errors that occurred executing the mutation.
   */
  errors: CreatePickup_pickUpCreate_errors[];
  pickUp: CreatePickup_pickUpCreate_pickUp | null;
  pickUpErrors: CreatePickup_pickUpCreate_pickUpErrors[];
}

export interface CreatePickup {
  /**
   * Create a PickUp Task.
   */
  pickUpCreate: CreatePickup_pickUpCreate | null;
}

export interface CreatePickupVariables {
  customer?: string | null;
  additionalNotesInput?: AdditionalNotesInput[] | null;
  date: any;
  startTime: any;
  endTime: any;
  isExpress?: boolean | null;
}
