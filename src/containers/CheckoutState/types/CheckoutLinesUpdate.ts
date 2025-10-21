/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { CheckoutLineInput, DimensionUnitsEnum, WeightUnitsEnum, CheckoutErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: CheckoutLinesUpdate
// ====================================================

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_shippingMethod {
  __typename: "ShippingMethod";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_shippingAddress_country {
  __typename: "CountryDisplay";
  /**
   * Country code.
   */
  code: string;
  /**
   * Country name.
   */
  country: string;
}

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_shippingAddress {
  __typename: "Address";
  /**
   * The ID of the object.
   */
  id: string;
  cityArea: string;
  phone: string | null;
  /**
   * Shop's default country.
   */
  country: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_shippingAddress_country;
}

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_billingAddress {
  __typename: "Address";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_availableShippingMethods {
  __typename: "ShippingMethod";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_totalPrice_gross {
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

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_totalPrice {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_totalPrice_gross;
}

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_variant_images {
  __typename: "ProductImage";
  /**
   * The ID of the object.
   */
  id: string;
  alt: string;
  /**
   * The URL of the image.
   */
  url: string;
}

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_variant_product_category {
  __typename: "Category";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_variant_product {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  category: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_variant_product_category | null;
}

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_variant {
  __typename: "ProductVariant";
  /**
   * The ID of the object.
   */
  id: string;
  sku: string;
  name: string;
  /**
   * List of images for the product variant.
   */
  images: (CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_variant_images | null)[] | null;
  product: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_variant_product;
}

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_length {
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

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_breadth {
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

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_pricePerPanel {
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

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_pricePerArea {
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

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_weight {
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

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_pricePerWeight {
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

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_extraData{
  key: string;
  value: string;
}

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines {
  __typename: "CheckoutLine";
  /**
   * The ID of the object.
   */
  id: string;
  quantity: number;
  /**
   * The sum of the checkout line price, taxes and discounts.
   */
  totalPrice: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_totalPrice | null;
  variant: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_variant;
  /**
   * price per panel.
   */
  length: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_length | null;
  /**
   * price per panel.
   */
  breadth: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_breadth | null;
  numberOfPanels: number;
  /**
   * price per panel.
   */
  pricePerPanel: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_pricePerPanel | null;
  areaSquare: number | null;
  /**
   * price per area.
   */
  pricePerArea: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_pricePerArea | null;
  subQuantity: number;
  weight: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_weight | null;
  /**
   * Price per weight.
   */
  pricePerWeight: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_pricePerWeight | null;

  extraData : (CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines_extraData | null)[] | null;
}

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_totalPrice_gross {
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

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_totalPrice_net {
  __typename: "Money";
  /**
   * Amount of money.
   */
  amount: number;
}

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_totalPrice {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_totalPrice_gross;
  /**
   * Amount of money without taxes.
   */
  net: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_totalPrice_net;
}

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_subtotalPrice_gross {
  __typename: "Money";
  /**
   * Amount of money.
   */
  amount: number;
}

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_subtotalPrice_net {
  __typename: "Money";
  /**
   * Amount of money.
   */
  amount: number;
}

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout_subtotalPrice {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_subtotalPrice_gross;
  /**
   * Amount of money without taxes.
   */
  net: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_subtotalPrice_net;
}

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkout {
  __typename: "Checkout";
  /**
   * The ID of the object.
   */
  id: string;
  shippingMethod: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_shippingMethod | null;
  shippingAddress: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_shippingAddress | null;
  billingAddress: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_billingAddress | null;
  /**
   * Shipping methods that can be used with this order.
   */
  availableShippingMethods: (CheckoutLinesUpdate_checkoutLinesUpdate_checkout_availableShippingMethods | null)[];
  /**
   * Email of a customer.
   */
  email: string;
  /**
   * The checkout's token.
   */
  token: any;
  /**
   * A list of checkout lines, each containing information about an item in the checkout.
   */
  lines: (CheckoutLinesUpdate_checkoutLinesUpdate_checkout_lines | null)[] | null;
  /**
   * The sum of the the checkout line prices, with all the taxes,shipping costs, and discounts included.
   */
  totalPrice: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_totalPrice | null;
  /**
   * The price of the checkout before shipping, with taxes included.
   */
  subtotalPrice: CheckoutLinesUpdate_checkoutLinesUpdate_checkout_subtotalPrice | null;
  /**
   * Returns True, if checkout requires shipping.
   */
  isShippingRequired: boolean;
  deliveryDate: string | null;
}

export interface CheckoutLinesUpdate_checkoutLinesUpdate_checkoutErrors {
  __typename: "CheckoutError";
  /**
   * Name of a field that caused the error. A value of `null` indicates that the
   * error isn't associated with a particular field.
   */
  field: string | null;
  /**
   * The error code.
   */
  code: CheckoutErrorCode;
  /**
   * The error message.
   */
  message: string | null;
}

export interface CheckoutLinesUpdate_checkoutLinesUpdate {
  __typename: "CheckoutLinesUpdate";
  /**
   * An updated checkout.
   */
  checkout: CheckoutLinesUpdate_checkoutLinesUpdate_checkout | null;
  checkoutErrors: CheckoutLinesUpdate_checkoutLinesUpdate_checkoutErrors[];
}

export interface CheckoutLinesUpdate {
  /**
   * (Custom implementation) Updates checkout line in the existing checkout.
   */
  checkoutLinesUpdate: CheckoutLinesUpdate_checkoutLinesUpdate | null;
}

export interface CheckoutLinesUpdateVariables {
  checkoutId: string;
  lines: (CheckoutLineInput | null)[];
}
