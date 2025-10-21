/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { CheckoutErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: checkoutPaymentMethodUpdate
// ====================================================

export interface checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_metadata {
  __typename: "MetadataItem";
  /**
   * Key of a metadata item.
   */
  key: string;
  /**
   * Value of a metadata item.
   */
  value: string;
}

export interface checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_lines_variant {
  __typename: "ProductVariant";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_lines {
  __typename: "CheckoutLine";
  /**
   * The ID of the object.
   */
  id: string;
  variant: checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_lines_variant;
}

export interface checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_totalPrice_gross {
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

export interface checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_totalPrice_net {
  __typename: "Money";
  /**
   * Amount of money.
   */
  amount: number;
}

export interface checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_totalPrice {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_totalPrice_gross;
  /**
   * Amount of money without taxes.
   */
  net: checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_totalPrice_net;
}

export interface checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_subtotalPrice_gross {
  __typename: "Money";
  /**
   * Amount of money.
   */
  amount: number;
}

export interface checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_subtotalPrice_net {
  __typename: "Money";
  /**
   * Amount of money.
   */
  amount: number;
}

export interface checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_subtotalPrice {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_subtotalPrice_gross;
  /**
   * Amount of money without taxes.
   */
  net: checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_subtotalPrice_net;
}

export interface checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_paymentMethod {
  __typename: "PaymentMethodType";
  cashbackDiscountAmount: number;
  couponDiscount: string | null;
  prepaidDiscountAmount: number;
}

export interface checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_discount {
  __typename: "Money";
  /**
   * Currency code.
   */
  currency: string;
  /**
   * Amount of money.
   */
  amount: number;
}

export interface checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_availablePaymentGateways_config {
  __typename: "GatewayConfigLine";
  /**
   * Gateway config key.
   */
  field: string;
  /**
   * Gateway config value for key.
   */
  value: string | null;
}

export interface checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_availablePaymentGateways {
  __typename: "PaymentGateway";
  /**
   * Payment gateway name.
   */
  name: string;
  /**
   * Payment gateway ID.
   */
  id: string;
  /**
   * Payment gateway client configuration.
   */
  config: checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_availablePaymentGateways_config[];
  /**
   * Payment gateway supported currencies.
   */
  currencies: (string | null)[];
}

export interface checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout {
  __typename: "Checkout";
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_metadata | null)[];
  voucherCode: string | null;
  created: any;
  /**
   * A list of checkout lines, each containing information about an item in the checkout.
   */
  lines: (checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_lines | null)[] | null;
  /**
   * The checkout's token.
   */
  token: any;
  /**
   * The sum of the the checkout line prices, with all the taxes,shipping costs, and discounts included.
   */
  totalPrice: checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_totalPrice | null;
  /**
   * The price of the checkout before shipping, with taxes included.
   */
  subtotalPrice: checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_subtotalPrice | null;
  /**
   * PaymentMethod of Checkout.
   */
  paymentMethod: checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_paymentMethod | null;
  discount: checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_discount | null;
  /**
   * List of available payment gateways.
   */
  availablePaymentGateways: checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout_availablePaymentGateways[];
}

export interface checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkoutErrors {
  __typename: "CheckoutError";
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
  code: CheckoutErrorCode;
}

export interface checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate {
  __typename: "UpdatePaymentMethod";
  /**
   * A checkout instance.
   */
  checkout: checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkout | null;
  checkoutErrors: checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate_checkoutErrors[];
}

export interface checkoutPaymentMethodUpdate {
  /**
   * Set the payment method of checkout
   */
  checkoutPaymentMethodUpdate: checkoutPaymentMethodUpdate_checkoutPaymentMethodUpdate | null;
}

export interface checkoutPaymentMethodUpdateVariables {
  checkoutId: string;
  gatewayId: string;
  useCashback: boolean;
}
