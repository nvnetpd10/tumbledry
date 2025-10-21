/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { CheckoutErrorCode } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: CheckoutCreateOrderMutation
// ====================================================

export interface CheckoutCreateOrderMutation_checkoutComplete_order_lines_totalPrice_gross {
  __typename: "Money";
  /**
   * Amount of money.
   */
  amount: number;
  /**
   * Currency code.
   */
  currency: string;
}

export interface CheckoutCreateOrderMutation_checkoutComplete_order_lines_totalPrice {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: CheckoutCreateOrderMutation_checkoutComplete_order_lines_totalPrice_gross;
}

export interface CheckoutCreateOrderMutation_checkoutComplete_order_lines {
  __typename: "OrderLine";
  /**
   * Price of the order line.
   */
  totalPrice: CheckoutCreateOrderMutation_checkoutComplete_order_lines_totalPrice | null;
}

export interface CheckoutCreateOrderMutation_checkoutComplete_order_payments {
  __typename: "Payment";
  /**
   * The ID of the object.
   */
  id: string;
  gateway: string;
  token: string;
}

export interface CheckoutCreateOrderMutation_checkoutComplete_order {
  __typename: "Order";
  /**
   * The ID of the object.
   */
  id: string;
  created: any;
  /**
   * List of order lines.
   */
  lines: (CheckoutCreateOrderMutation_checkoutComplete_order_lines | null)[];
  /**
   * List of payments for the order.
   */
  payments: (CheckoutCreateOrderMutation_checkoutComplete_order_payments | null)[] | null;
}

export interface CheckoutCreateOrderMutation_checkoutComplete_checkoutErrors {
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

export interface CheckoutCreateOrderMutation_checkoutComplete {
  __typename: "CheckoutComplete";
  /**
   * Placed order.
   */
  order: CheckoutCreateOrderMutation_checkoutComplete_order | null;
  checkoutErrors: CheckoutCreateOrderMutation_checkoutComplete_checkoutErrors[];
}

export interface CheckoutCreateOrderMutation {
  /**
   * (Custom implementation) Completes the checkout. As a result a new order is
   * created and a payment charge is made. This action requires a successful
   * payment before it can be performed. In case additional confirmation step as 3D
   * secure is required confirmationNeeded flag will be set to True and no order
   * created until payment is confirmed with second call of this mutation.
   */
  checkoutComplete: CheckoutCreateOrderMutation_checkoutComplete | null;
}

export interface CheckoutCreateOrderMutationVariables {
  checkoutId: string;
  paymentData?: any | null;
}
