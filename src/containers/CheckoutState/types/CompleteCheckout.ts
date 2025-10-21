/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { DimensionUnitsEnum, WeightUnitsEnum, CheckoutErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: CompleteCheckout
// ====================================================

export interface CompleteCheckout_checkoutComplete_order_lines_totalPrice_gross {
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

export interface CompleteCheckout_checkoutComplete_order_lines_totalPrice {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: CompleteCheckout_checkoutComplete_order_lines_totalPrice_gross;
}

export interface CompleteCheckout_checkoutComplete_order_lines_length {
  __typename: "Dimension";
  /**
   * Distance unit.
   */
  unit: DimensionUnitsEnum;
  /**
   * Distance value.
   */
  value: number;
}

export interface CompleteCheckout_checkoutComplete_order_lines_breadth {
  __typename: "Dimension";
  /**
   * Distance unit.
   */
  unit: DimensionUnitsEnum;
  /**
   * Distance value.
   */
  value: number;
}

export interface CompleteCheckout_checkoutComplete_order_lines_pricePerPanel {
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

export interface CompleteCheckout_checkoutComplete_order_lines_weight {
  __typename: "Weight";
  /**
   * Weight unit.
   */
  unit: WeightUnitsEnum;
  /**
   * Weight value.
   */
  value: number;
}

export interface CompleteCheckout_checkoutComplete_order_lines_pricePerWeight {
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

export interface CompleteCheckout_checkoutComplete_order_lines_pricePerArea {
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

export interface CompleteCheckout_checkoutComplete_order_lines_addOns_addOn_variant {
  __typename: "ProductVariant";
  name: string;
  sku: string;
}

export interface CompleteCheckout_checkoutComplete_order_lines_addOns_addOn {
  __typename: "AddOnsType";
  variant: CompleteCheckout_checkoutComplete_order_lines_addOns_addOn_variant;
}

export interface CompleteCheckout_checkoutComplete_order_lines_addOns {
  __typename: "OrderAddOnLinesType";
  /**
   * The ID of the object.
   */
  id: string;
  addOn: CompleteCheckout_checkoutComplete_order_lines_addOns_addOn;
}

export interface CompleteCheckout_checkoutComplete_order_lines {
  __typename: "OrderLine";
  /**
   * Price of the order line.
   */
  totalPrice: CompleteCheckout_checkoutComplete_order_lines_totalPrice | null;
  /**
   * price per panel.
   */
  length: CompleteCheckout_checkoutComplete_order_lines_length | null;
  /**
   * price per panel.
   */
  breadth: CompleteCheckout_checkoutComplete_order_lines_breadth | null;
  numberOfPanels: number;
  /**
   * price per panel.
   */
  pricePerPanel: CompleteCheckout_checkoutComplete_order_lines_pricePerPanel | null;
  weight: CompleteCheckout_checkoutComplete_order_lines_weight | null;
  /**
   * Price per weight.
   */
  pricePerWeight: CompleteCheckout_checkoutComplete_order_lines_pricePerWeight | null;
  areaSquare: number | null;
  /**
   * price per panel.
   */
  pricePerArea: CompleteCheckout_checkoutComplete_order_lines_pricePerArea | null;
  /**
   * add ons of a Orderline
   */
  addOns: (CompleteCheckout_checkoutComplete_order_lines_addOns | null)[] | null;
  /**
   * The ID of the object.
   */
  id: string;
  quantity: number;
}

export interface CompleteCheckout_checkoutComplete_order_totalBalance {
  __typename: "Money";
  /**
   * Amount of money.
   */
  amount: number;
}

export interface CompleteCheckout_checkoutComplete_order {
  __typename: "Order";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * List of order lines.
   */
  lines: (CompleteCheckout_checkoutComplete_order_lines | null)[];
  /**
   * User-friendly number of an order.
   */
  number: string | null;
  /**
   * Email address of the customer.
   */
  userEmail: string | null;
  /**
   * The difference between the paid and the order total amount.
   */
  totalBalance: CompleteCheckout_checkoutComplete_order_totalBalance;
}

export interface CompleteCheckout_checkoutComplete_checkoutErrors {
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

export interface CompleteCheckout_checkoutComplete {
  __typename: "CheckoutComplete";
  /**
   * Placed order.
   */
  order: CompleteCheckout_checkoutComplete_order | null;
  /**
   * Set to true if payment needs to be confirmed before checkout is complete.
   */
  confirmationNeeded: boolean;
  /**
   * Confirmation data used to process additional authorization steps.
   */
  confirmationData: any | null;
  checkoutErrors: CompleteCheckout_checkoutComplete_checkoutErrors[];
}

export interface CompleteCheckout {
  /**
   * (Custom implementation) Completes the checkout. As a result a new order is
   * created and a payment charge is made. This action requires a successful
   * payment before it can be performed. In case additional confirmation step as 3D
   * secure is required confirmationNeeded flag will be set to True and no order
   * created until payment is confirmed with second call of this mutation.
   */
  checkoutComplete: CompleteCheckout_checkoutComplete | null;
}

export interface CompleteCheckoutVariables {
  checkoutId: string;
}
