/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { PaymentInput, PaymentErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: paymentMethodCreate
// ====================================================

export interface paymentMethodCreate_checkoutPaymentCreate_checkout_availablePaymentGateways {
  __typename: "PaymentGateway";
  /**
   * Payment gateway name.
   */
  name: string;
  /**
   * Payment gateway ID.
   */
  id: string;
}

export interface paymentMethodCreate_checkoutPaymentCreate_checkout {
  __typename: "Checkout";
  /**
   * List of available payment gateways.
   */
  availablePaymentGateways: paymentMethodCreate_checkoutPaymentCreate_checkout_availablePaymentGateways[];
}

export interface paymentMethodCreate_checkoutPaymentCreate_paymentErrors {
  __typename: "PaymentError";
  /**
   * The error message.
   */
  message: string | null;
  /**
   * Name of a field that caused the error. A value of `null` indicates that the
   * error isn't associated with a particular field.
   */
  field: string | null;
  /**
   * The error code.
   */
  code: PaymentErrorCode;
}

export interface paymentMethodCreate_checkoutPaymentCreate {
  __typename: "CheckoutPaymentCreate";
  /**
   * Related checkout object.
   */
  checkout: paymentMethodCreate_checkoutPaymentCreate_checkout | null;
  paymentErrors: paymentMethodCreate_checkoutPaymentCreate_paymentErrors[];
}

export interface paymentMethodCreate {
  /**
   * (Custom Implementation) Create a new payment via selected gateway for given checkout.
   */
  checkoutPaymentCreate: paymentMethodCreate_checkoutPaymentCreate | null;
}

export interface paymentMethodCreateVariables {
  checkoutId: string;
  input: PaymentInput;
}
