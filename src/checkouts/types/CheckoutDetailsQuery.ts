/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { CheckoutEventsEnum, WeightUnitsEnum } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: CheckoutDetailsQuery
// ====================================================

export interface CheckoutDetailsQuery_checkout_metadata {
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

export interface CheckoutDetailsQuery_checkout_privateMetadata {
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

export interface CheckoutDetailsQuery_checkout_events_user {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
}

export interface CheckoutDetailsQuery_checkout_events {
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
  user: CheckoutDetailsQuery_checkout_events_user | null;
}

export interface CheckoutDetailsQuery_checkout_billingAddress_country {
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

export interface CheckoutDetailsQuery_checkout_billingAddress {
  __typename: "Address";
  city: string;
  cityArea: string;
  companyName: string;
  /**
   * Shop's default country.
   */
  country: CheckoutDetailsQuery_checkout_billingAddress_country;
  countryArea: string;
  firstName: string;
  /**
   * The ID of the object.
   */
  id: string;
  lastName: string;
  phone: string | null;
  postalCode: string;
  streetAddress1: string;
  streetAddress2: string;
}

export interface CheckoutDetailsQuery_checkout_shippingAddress_country {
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

export interface CheckoutDetailsQuery_checkout_shippingAddress {
  __typename: "Address";
  city: string;
  cityArea: string;
  companyName: string;
  /**
   * Shop's default country.
   */
  country: CheckoutDetailsQuery_checkout_shippingAddress_country;
  countryArea: string;
  firstName: string;
  /**
   * The ID of the object.
   */
  id: string;
  lastName: string;
  phone: string | null;
  postalCode: string;
  streetAddress1: string;
  streetAddress2: string;
}

export interface CheckoutDetailsQuery_checkout_discount {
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

export interface CheckoutDetailsQuery_checkout_totalPrice_gross {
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

export interface CheckoutDetailsQuery_checkout_totalPrice {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: CheckoutDetailsQuery_checkout_totalPrice_gross;
}

export interface CheckoutDetailsQuery_checkout_availablePaymentGateways {
  __typename: "PaymentGateway";
  /**
   * Payment gateway ID.
   */
  id: string;
  /**
   * Payment gateway name.
   */
  name: string;
}

export interface CheckoutDetailsQuery_checkout_user_metadata {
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

export interface CheckoutDetailsQuery_checkout_user_defaultShippingAddress_country {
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

export interface CheckoutDetailsQuery_checkout_user_defaultShippingAddress {
  __typename: "Address";
  city: string;
  cityArea: string;
  companyName: string;
  /**
   * Shop's default country.
   */
  country: CheckoutDetailsQuery_checkout_user_defaultShippingAddress_country;
  countryArea: string;
  firstName: string;
  /**
   * The ID of the object.
   */
  id: string;
  lastName: string;
  phone: string | null;
  postalCode: string;
  streetAddress1: string;
  streetAddress2: string;
}

export interface CheckoutDetailsQuery_checkout_user_defaultBillingAddress_country {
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

export interface CheckoutDetailsQuery_checkout_user_defaultBillingAddress {
  __typename: "Address";
  city: string;
  cityArea: string;
  companyName: string;
  /**
   * Shop's default country.
   */
  country: CheckoutDetailsQuery_checkout_user_defaultBillingAddress_country;
  countryArea: string;
  firstName: string;
  /**
   * The ID of the object.
   */
  id: string;
  lastName: string;
  phone: string | null;
  postalCode: string;
  streetAddress1: string;
  streetAddress2: string;
}

export interface CheckoutDetailsQuery_checkout_user {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  /**
   * The phone number of the user.
   */
  phone: string | null;
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (CheckoutDetailsQuery_checkout_user_metadata | null)[];
  dateJoined: any;
  lastLogin: any | null;
  defaultShippingAddress: CheckoutDetailsQuery_checkout_user_defaultShippingAddress | null;
  defaultBillingAddress: CheckoutDetailsQuery_checkout_user_defaultBillingAddress | null;
  /**
   * A note about the customer.
   */
  note: string | null;
  isActive: boolean;
}

export interface CheckoutDetailsQuery_checkout_lines_totalPrice_gross {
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

export interface CheckoutDetailsQuery_checkout_lines_totalPrice {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: CheckoutDetailsQuery_checkout_lines_totalPrice_gross;
}

export interface CheckoutDetailsQuery_checkout_lines_variant_tags {
  __typename: "TagType";
  /**
   * The name of the tag
   */
  name: string;
}

export interface CheckoutDetailsQuery_checkout_lines_variant_metadata {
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

export interface CheckoutDetailsQuery_checkout_lines_variant_privateMetadata {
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

export interface CheckoutDetailsQuery_checkout_lines_variant_attributes_attribute_values {
  __typename: "AttributeValue";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * Name of a value displayed in the interface.
   */
  name: string | null;
  /**
   * Internal representation of a value (unique per attribute).
   */
  slug: string | null;
}

export interface CheckoutDetailsQuery_checkout_lines_variant_attributes_attribute {
  __typename: "Attribute";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * Name of an attribute displayed in the interface.
   */
  name: string | null;
  /**
   * Internal representation of an attribute name.
   */
  slug: string | null;
  /**
   * Whether the attribute requires values to be passed or not.
   */
  valueRequired: boolean;
  /**
   * List of attribute's values.
   */
  values: (CheckoutDetailsQuery_checkout_lines_variant_attributes_attribute_values | null)[] | null;
}

export interface CheckoutDetailsQuery_checkout_lines_variant_attributes_values {
  __typename: "AttributeValue";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * Name of a value displayed in the interface.
   */
  name: string | null;
  /**
   * Internal representation of a value (unique per attribute).
   */
  slug: string | null;
}

export interface CheckoutDetailsQuery_checkout_lines_variant_attributes {
  __typename: "SelectedAttribute";
  /**
   * Name of an attribute displayed in the interface.
   */
  attribute: CheckoutDetailsQuery_checkout_lines_variant_attributes_attribute;
  /**
   * Values of an attribute.
   */
  values: (CheckoutDetailsQuery_checkout_lines_variant_attributes_values | null)[];
}

export interface CheckoutDetailsQuery_checkout_lines_variant_costPrice {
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

export interface CheckoutDetailsQuery_checkout_lines_variant_images {
  __typename: "ProductImage";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * The URL of the image.
   */
  url: string;
}

export interface CheckoutDetailsQuery_checkout_lines_variant_price {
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

export interface CheckoutDetailsQuery_checkout_lines_variant_product_category {
  __typename: "Category";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  slug: string;
}

export interface CheckoutDetailsQuery_checkout_lines_variant_product_defaultVariant {
  __typename: "ProductVariant";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface CheckoutDetailsQuery_checkout_lines_variant_product_images {
  __typename: "ProductImage";
  /**
   * The ID of the object.
   */
  id: string;
  alt: string;
  sortOrder: number | null;
  /**
   * The URL of the image.
   */
  url: string;
}

export interface CheckoutDetailsQuery_checkout_lines_variant_product_tags {
  __typename: "TagType";
  /**
   * The name of the tag
   */
  name: string;
}

export interface CheckoutDetailsQuery_checkout_lines_variant_product_thumbnail {
  __typename: "Image";
  /**
   * The URL of the image.
   */
  url: string;
}

export interface CheckoutDetailsQuery_checkout_lines_variant_product_variants_images {
  __typename: "ProductImage";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * The URL of the image.
   */
  url: string;
}

export interface CheckoutDetailsQuery_checkout_lines_variant_product_variants {
  __typename: "ProductVariant";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  sku: string;
  /**
   * List of images for the product variant.
   */
  images: (CheckoutDetailsQuery_checkout_lines_variant_product_variants_images | null)[] | null;
}

export interface CheckoutDetailsQuery_checkout_lines_variant_product {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  category: CheckoutDetailsQuery_checkout_lines_variant_product_category | null;
  defaultVariant: CheckoutDetailsQuery_checkout_lines_variant_product_defaultVariant | null;
  /**
   * List of images for the product.
   */
  images: (CheckoutDetailsQuery_checkout_lines_variant_product_images | null)[] | null;
  name: string;
  /**
   * Tags
   */
  tags: (CheckoutDetailsQuery_checkout_lines_variant_product_tags | null)[] | null;
  /**
   * The main thumbnail for a product.
   */
  thumbnail: CheckoutDetailsQuery_checkout_lines_variant_product_thumbnail | null;
  /**
   * List of variants for the product.
   */
  variants: (CheckoutDetailsQuery_checkout_lines_variant_product_variants | null)[] | null;
}

export interface CheckoutDetailsQuery_checkout_lines_variant_stocks_warehouse {
  __typename: "Warehouse";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface CheckoutDetailsQuery_checkout_lines_variant_stocks {
  __typename: "Stock";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * Quantity of a product in the warehouse's possession, including the allocated stock that is waiting for shipment.
   */
  quantity: number;
  /**
   * Quantity allocated for orders
   */
  quantityAllocated: number;
  warehouse: CheckoutDetailsQuery_checkout_lines_variant_stocks_warehouse;
}

export interface CheckoutDetailsQuery_checkout_lines_variant_weight {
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

export interface CheckoutDetailsQuery_checkout_lines_variant {
  __typename: "ProductVariant";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * List of tags associated with the product variant
   */
  tags: (CheckoutDetailsQuery_checkout_lines_variant_tags | null)[] | null;
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (CheckoutDetailsQuery_checkout_lines_variant_metadata | null)[];
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (CheckoutDetailsQuery_checkout_lines_variant_privateMetadata | null)[];
  /**
   * List of attributes assigned to this variant.
   */
  attributes: CheckoutDetailsQuery_checkout_lines_variant_attributes[];
  /**
   * Cost price of the variant.
   */
  costPrice: CheckoutDetailsQuery_checkout_lines_variant_costPrice | null;
  /**
   * List of images for the product variant.
   */
  images: (CheckoutDetailsQuery_checkout_lines_variant_images | null)[] | null;
  name: string;
  /**
   * Base price of a product variant. This field is restricted for admins. Use the
   * pricing field to get the public price for customers.
   */
  price: CheckoutDetailsQuery_checkout_lines_variant_price | null;
  product: CheckoutDetailsQuery_checkout_lines_variant_product;
  sku: string;
  /**
   * Stocks for the product variant.
   */
  stocks: (CheckoutDetailsQuery_checkout_lines_variant_stocks | null)[] | null;
  trackInventory: boolean;
  weight: CheckoutDetailsQuery_checkout_lines_variant_weight | null;
}

export interface CheckoutDetailsQuery_checkout_lines {
  __typename: "CheckoutLine";
  /**
   * The ID of the object.
   */
  id: string;
  quantity: number;
  /**
   * The sum of the checkout line price, taxes and discounts.
   */
  totalPrice: CheckoutDetailsQuery_checkout_lines_totalPrice | null;
  variant: CheckoutDetailsQuery_checkout_lines_variant;
}

export interface CheckoutDetailsQuery_checkout {
  __typename: "Checkout";
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (CheckoutDetailsQuery_checkout_metadata | null)[];
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (CheckoutDetailsQuery_checkout_privateMetadata | null)[];
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * The checkout's token.
   */
  token: any;
  created: any;
  lastChange: any;
  /**
   * Checkout Url
   */
  checkoutUrl: string | null;
  /**
   * List of events associated with the checkout.
   */
  events: (CheckoutDetailsQuery_checkout_events | null)[] | null;
  billingAddress: CheckoutDetailsQuery_checkout_billingAddress | null;
  shippingAddress: CheckoutDetailsQuery_checkout_shippingAddress | null;
  discount: CheckoutDetailsQuery_checkout_discount | null;
  voucherCode: string | null;
  discountName: string | null;
  /**
   * Email of a customer.
   */
  email: string;
  quantity: number;
  /**
   * The sum of the the checkout line prices, with all the taxes,shipping costs, and discounts included.
   */
  totalPrice: CheckoutDetailsQuery_checkout_totalPrice | null;
  /**
   * List of available payment gateways.
   */
  availablePaymentGateways: CheckoutDetailsQuery_checkout_availablePaymentGateways[];
  user: CheckoutDetailsQuery_checkout_user | null;
  /**
   * A list of checkout lines, each containing information about an item in the checkout.
   */
  lines: (CheckoutDetailsQuery_checkout_lines | null)[] | null;
}

export interface CheckoutDetailsQuery {
  /**
   * Look up a checkout by token.
   */
  checkout: CheckoutDetailsQuery_checkout | null;
}

export interface CheckoutDetailsQueryVariables {
  token?: any | null;
}
