/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { CheckoutLineInput, DimensionUnitsEnum, WeightUnitsEnum, CheckoutErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: createCheckoutNext
// ====================================================

export interface createCheckoutNext_checkoutCreate_checkout_shippingMethod {
  __typename: "ShippingMethod";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface createCheckoutNext_checkoutCreate_checkout_shippingAddress_country {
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

export interface createCheckoutNext_checkoutCreate_checkout_shippingAddress {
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
  country: createCheckoutNext_checkoutCreate_checkout_shippingAddress_country;
}

export interface createCheckoutNext_checkoutCreate_checkout_billingAddress {
  __typename: "Address";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface createCheckoutNext_checkoutCreate_checkout_availableShippingMethods {
  __typename: "ShippingMethod";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface createCheckoutNext_checkoutCreate_checkout_lines_totalPrice_gross {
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

export interface createCheckoutNext_checkoutCreate_checkout_lines_totalPrice {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: createCheckoutNext_checkoutCreate_checkout_lines_totalPrice_gross;
}

export interface createCheckoutNext_checkoutCreate_checkout_lines_variant_images {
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

export interface createCheckoutNext_checkoutCreate_checkout_lines_variant_product_category {
  __typename: "Category";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface createCheckoutNext_checkoutCreate_checkout_lines_variant_product {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  category: createCheckoutNext_checkoutCreate_checkout_lines_variant_product_category | null;
}

export interface createCheckoutNext_checkoutCreate_checkout_lines_variant {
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
  images: (createCheckoutNext_checkoutCreate_checkout_lines_variant_images | null)[] | null;
  product: createCheckoutNext_checkoutCreate_checkout_lines_variant_product;
}

export interface createCheckoutNext_checkoutCreate_checkout_lines_length {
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

export interface createCheckoutNext_checkoutCreate_checkout_lines_breadth {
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

export interface createCheckoutNext_checkoutCreate_checkout_lines_pricePerPanel {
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

export interface createCheckoutNext_checkoutCreate_checkout_lines_pricePerArea {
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

export interface createCheckoutNext_checkoutCreate_checkout_lines_weight {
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

export interface createCheckoutNext_checkoutCreate_checkout_lines_pricePerWeight {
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

export interface createCheckoutNext_checkoutCreate_checkout_lines {
  __typename: "CheckoutLine";
  /**
   * The ID of the object.
   */
  id: string;
  quantity: number;
  /**
   * The sum of the checkout line price, taxes and discounts.
   */
  totalPrice: createCheckoutNext_checkoutCreate_checkout_lines_totalPrice | null;
  variant: createCheckoutNext_checkoutCreate_checkout_lines_variant;
  /**
   * price per panel.
   */
  length: createCheckoutNext_checkoutCreate_checkout_lines_length | null;
  /**
   * price per panel.
   */
  breadth: createCheckoutNext_checkoutCreate_checkout_lines_breadth | null;
  numberOfPanels: number;
  /**
   * price per panel.
   */
  pricePerPanel: createCheckoutNext_checkoutCreate_checkout_lines_pricePerPanel | null;
  areaSquare: number | null;
  /**
   * price per area.
   */
  pricePerArea: createCheckoutNext_checkoutCreate_checkout_lines_pricePerArea | null;
  subQuantity: number;
  weight: createCheckoutNext_checkoutCreate_checkout_lines_weight | null;
  /**
   * Price per weight.
   */
  pricePerWeight: createCheckoutNext_checkoutCreate_checkout_lines_pricePerWeight | null;
}

export interface createCheckoutNext_checkoutCreate_checkout_totalPrice_gross {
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

export interface createCheckoutNext_checkoutCreate_checkout_totalPrice_net {
  __typename: "Money";
  /**
   * Amount of money.
   */
  amount: number;
}

export interface createCheckoutNext_checkoutCreate_checkout_totalPrice {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: createCheckoutNext_checkoutCreate_checkout_totalPrice_gross;
  /**
   * Amount of money without taxes.
   */
  net: createCheckoutNext_checkoutCreate_checkout_totalPrice_net;
}

export interface createCheckoutNext_checkoutCreate_checkout_subtotalPrice_gross {
  __typename: "Money";
  /**
   * Amount of money.
   */
  amount: number;
}

export interface createCheckoutNext_checkoutCreate_checkout_subtotalPrice_net {
  __typename: "Money";
  /**
   * Amount of money.
   */
  amount: number;
}

export interface createCheckoutNext_checkoutCreate_checkout_subtotalPrice {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: createCheckoutNext_checkoutCreate_checkout_subtotalPrice_gross;
  /**
   * Amount of money without taxes.
   */
  net: createCheckoutNext_checkoutCreate_checkout_subtotalPrice_net;
}

export interface  checkoutNext_checkout_service
{
  id: string;
  name: string;
  serviceCode: string;
}

export interface createCheckoutNext_checkoutCreate_checkout {
  __typename: "Checkout";
  /**
   * The ID of the object.
   */
  id: string;
  shippingMethod: createCheckoutNext_checkoutCreate_checkout_shippingMethod | null;
  shippingAddress: createCheckoutNext_checkoutCreate_checkout_shippingAddress | null;
  billingAddress: createCheckoutNext_checkoutCreate_checkout_billingAddress | null;
  /**
   * Shipping methods that can be used with this order.
   */
  availableShippingMethods: (createCheckoutNext_checkoutCreate_checkout_availableShippingMethods | null)[];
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
  lines: (createCheckoutNext_checkoutCreate_checkout_lines | null)[] | null;
  /**
   * The sum of the the checkout line prices, with all the taxes,shipping costs, and discounts included.
   */
  totalPrice: createCheckoutNext_checkoutCreate_checkout_totalPrice | null;
  /**
   * The price of the checkout before shipping, with taxes included.
   */
  subtotalPrice: createCheckoutNext_checkoutCreate_checkout_subtotalPrice | null;
  /**
   * Returns True, if checkout requires shipping.
   */
  isShippingRequired: boolean;

  service: checkoutNext_checkout_service | null;

  deliveryDate: string | null;
}

export interface createCheckoutNext_checkoutCreate_checkoutErrors {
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

export interface createCheckoutNext_checkoutCreate {
  __typename: "CheckoutCreate";
  checkout: createCheckoutNext_checkoutCreate_checkout | null;
  checkoutErrors: createCheckoutNext_checkoutCreate_checkoutErrors[];
}

export interface createCheckoutNext {
  /**
   * Create a new checkout.
   */
  checkoutCreate: createCheckoutNext_checkoutCreate | null;
}

export interface createCheckoutNextVariables {
  lines: (CheckoutLineInput | null)[];
  shippingAddress: string;
  billingAddress: string;
  clientId?: string;
  serviceId?: string;
  cartId: string;
}
