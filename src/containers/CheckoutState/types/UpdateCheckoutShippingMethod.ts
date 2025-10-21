/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: UpdateCheckoutShippingMethod
// ====================================================

export interface UpdateCheckoutShippingMethod_checkoutShippingMethodUpdate_checkout_paymentMethod {
  __typename: "PaymentMethodType";
  cashbackDiscountAmount: number;
  couponDiscount: string | null;
  prepaidDiscountAmount: number;
}

export interface UpdateCheckoutShippingMethod_checkoutShippingMethodUpdate_checkout {
  __typename: "Checkout";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * PaymentMethod of Checkout.
   */
  paymentMethod: UpdateCheckoutShippingMethod_checkoutShippingMethodUpdate_checkout_paymentMethod | null;
}

export interface UpdateCheckoutShippingMethod_checkoutShippingMethodUpdate_errors {
  __typename: "Error";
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

export interface UpdateCheckoutShippingMethod_checkoutShippingMethodUpdate {
  __typename: "CheckoutShippingMethodUpdate";
  /**
   * An updated checkout.
   */
  checkout: UpdateCheckoutShippingMethod_checkoutShippingMethodUpdate_checkout | null;
  /**
   * List of errors that occurred executing the mutation.
   */
  errors: UpdateCheckoutShippingMethod_checkoutShippingMethodUpdate_errors[];
}

export interface UpdateCheckoutShippingMethod {
  /**
   * Updates the shipping address of the checkout.
   */
  checkoutShippingMethodUpdate: UpdateCheckoutShippingMethod_checkoutShippingMethodUpdate | null;
}

export interface UpdateCheckoutShippingMethodVariables {
  checkoutId: string;
  shippingMethodId: string;
}
