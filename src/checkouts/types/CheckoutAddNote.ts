/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { CheckoutAddNoteInput, CheckoutErrorCode, CheckoutEventsEnum } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: CheckoutAddNote
// ====================================================

export interface CheckoutAddNote_checkoutAddNote_errors {
  __typename: "CheckoutError";
  /**
   * The error code.
   */
  code: CheckoutErrorCode;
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

export interface CheckoutAddNote_checkoutAddNote_checkout_events_user {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
}

export interface CheckoutAddNote_checkoutAddNote_checkout_events {
  __typename: "CheckoutEvent";
  /**
   * The ID of the object.
   */
  id: string;
  date: any;
  /**
   * Checkout event type.
   */
  type: CheckoutEventsEnum | null;
  parameters: any;
  user: CheckoutAddNote_checkoutAddNote_checkout_events_user | null;
}

export interface CheckoutAddNote_checkoutAddNote_checkout {
  __typename: "Checkout";
  /**
   * The ID of the object.
   */
  id: string;
  note: string;
  /**
   * List of events associated with the checkout.
   */
  events: (CheckoutAddNote_checkoutAddNote_checkout_events | null)[] | null;
}

export interface CheckoutAddNote_checkoutAddNote {
  __typename: "CheckoutAddNote";
  errors: CheckoutAddNote_checkoutAddNote_errors[];
  /**
   * Checkout with the note added.
   */
  checkout: CheckoutAddNote_checkoutAddNote_checkout | null;
}

export interface CheckoutAddNote {
  /**
   * Adds note to the checkout.
   */
  checkoutAddNote: CheckoutAddNote_checkoutAddNote | null;
}

export interface CheckoutAddNoteVariables {
  id: string;
  input: CheckoutAddNoteInput;
}
