/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { DimensionUnitsEnum, WeightUnitsEnum } from "./../../../types/globalTypes";

// ====================================================
// GraphQL fragment: checkoutLineFragment
// ====================================================

export interface checkoutLineFragment_shippingMethod {
  __typename: "ShippingMethod";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface checkoutLineFragment_shippingAddress_country {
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

export interface checkoutLineFragment_shippingAddress {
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
  country: checkoutLineFragment_shippingAddress_country;
}

export interface checkoutLineFragment_billingAddress {
  __typename: "Address";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface checkoutLineFragment_availableShippingMethods {
  __typename: "ShippingMethod";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface checkoutLineFragment_lines_totalPrice_gross {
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

export interface checkoutLineFragment_lines_totalPrice {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: checkoutLineFragment_lines_totalPrice_gross;
}

export interface checkoutLineFragment_lines_variant_images {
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

export interface checkoutLineFragment_lines_variant_product_category {
  __typename: "Category";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface checkoutLineFragment_lines_variant_product {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  category: checkoutLineFragment_lines_variant_product_category | null;
}

export interface checkoutLineFragment_lines_variant {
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
  images: (checkoutLineFragment_lines_variant_images | null)[] | null;
  product: checkoutLineFragment_lines_variant_product;
}

export interface checkoutLineFragment_lines_length {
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

export interface checkoutLineFragment_lines_breadth {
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

export interface checkoutLineFragment_lines_pricePerPanel {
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

export interface checkoutLineFragment_lines_pricePerArea {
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

export interface checkoutLineFragment_lines_weight {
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

export interface checkoutLineFragment_lines_pricePerWeight {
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

export interface checkoutLineFragment_lines {
  __typename: "CheckoutLine";
  /**
   * The ID of the object.
   */
  id: string;
  quantity: number;
  /**
   * The sum of the checkout line price, taxes and discounts.
   */
  totalPrice: checkoutLineFragment_lines_totalPrice | null;
  variant: checkoutLineFragment_lines_variant;
  /**
   * price per panel.
   */
  length: checkoutLineFragment_lines_length | null;
  /**
   * price per panel.
   */
  breadth: checkoutLineFragment_lines_breadth | null;
  numberOfPanels: number;
  /**
   * price per panel.
   */
  pricePerPanel: checkoutLineFragment_lines_pricePerPanel | null;
  areaSquare: number | null;
  /**
   * price per area.
   */
  pricePerArea: checkoutLineFragment_lines_pricePerArea | null;
  subQuantity: number;
  weight: checkoutLineFragment_lines_weight | null;
  /**
   * Price per weight.
   */
  pricePerWeight: checkoutLineFragment_lines_pricePerWeight | null;
}

export interface checkoutLineFragment_totalPrice_gross {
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

export interface checkoutLineFragment_totalPrice_net {
  __typename: "Money";
  /**
   * Amount of money.
   */
  amount: number;
}

export interface checkoutLineFragment_totalPrice {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: checkoutLineFragment_totalPrice_gross;
  /**
   * Amount of money without taxes.
   */
  net: checkoutLineFragment_totalPrice_net;
}

export interface checkoutLineFragment_subtotalPrice_gross {
  __typename: "Money";
  /**
   * Amount of money.
   */
  amount: number;
}

export interface checkoutLineFragment_subtotalPrice_net {
  __typename: "Money";
  /**
   * Amount of money.
   */
  amount: number;
}

export interface checkoutLineFragment_subtotalPrice {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: checkoutLineFragment_subtotalPrice_gross;
  /**
   * Amount of money without taxes.
   */
  net: checkoutLineFragment_subtotalPrice_net;
}

export interface checkoutLineFragment {
  __typename: "Checkout";
  /**
   * The ID of the object.
   */
  id: string;
  shippingMethod: checkoutLineFragment_shippingMethod | null;
  shippingAddress: checkoutLineFragment_shippingAddress | null;
  billingAddress: checkoutLineFragment_billingAddress | null;
  /**
   * Shipping methods that can be used with this order.
   */
  availableShippingMethods: (checkoutLineFragment_availableShippingMethods | null)[];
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
  lines: (checkoutLineFragment_lines | null)[] | null;
  /**
   * The sum of the the checkout line prices, with all the taxes,shipping costs, and discounts included.
   */
  totalPrice: checkoutLineFragment_totalPrice | null;
  /**
   * The price of the checkout before shipping, with taxes included.
   */
  subtotalPrice: checkoutLineFragment_subtotalPrice | null;
  /**
   * Returns True, if checkout requires shipping.
   */
  isShippingRequired: boolean;
}
