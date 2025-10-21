/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { WeightUnitsEnum } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: ProductSkus
// ====================================================

export interface ProductSkus_productSkus_tags {
  __typename: "TagType";
  /**
   * The name of the tag
   */
  name: string;
}

export interface ProductSkus_productSkus_metadata {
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

export interface ProductSkus_productSkus_privateMetadata {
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

export interface ProductSkus_productSkus_attributes_attribute_values {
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

export interface ProductSkus_productSkus_attributes_attribute {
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
  values: (ProductSkus_productSkus_attributes_attribute_values | null)[] | null;
}

export interface ProductSkus_productSkus_attributes_values {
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

export interface ProductSkus_productSkus_attributes {
  __typename: "SelectedAttribute";
  /**
   * Name of an attribute displayed in the interface.
   */
  attribute: ProductSkus_productSkus_attributes_attribute;
  /**
   * Values of an attribute.
   */
  values: (ProductSkus_productSkus_attributes_values | null)[];
}

export interface ProductSkus_productSkus_costPrice {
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

export interface ProductSkus_productSkus_images {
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

export interface ProductSkus_productSkus_price {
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

export interface ProductSkus_productSkus_product_category {
  __typename: "Category";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  slug: string;
}

export interface ProductSkus_productSkus_product_defaultVariant {
  __typename: "ProductVariant";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface ProductSkus_productSkus_product_images {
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

export interface ProductSkus_productSkus_product_tags {
  __typename: "TagType";
  /**
   * The name of the tag
   */
  name: string;
}

export interface ProductSkus_productSkus_product_thumbnail {
  __typename: "Image";
  /**
   * The URL of the image.
   */
  url: string;
}

export interface ProductSkus_productSkus_product_variants_images {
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

export interface ProductSkus_productSkus_product_variants {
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
  images: (ProductSkus_productSkus_product_variants_images | null)[] | null;
}

export interface ProductSkus_productSkus_product {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  category: ProductSkus_productSkus_product_category | null;
  defaultVariant: ProductSkus_productSkus_product_defaultVariant | null;
  /**
   * List of images for the product.
   */
  images: (ProductSkus_productSkus_product_images | null)[] | null;
  name: string;
  /**
   * Tags
   */
  tags: (ProductSkus_productSkus_product_tags | null)[] | null;
  /**
   * The main thumbnail for a product.
   */
  thumbnail: ProductSkus_productSkus_product_thumbnail | null;
  /**
   * List of variants for the product.
   */
  variants: (ProductSkus_productSkus_product_variants | null)[] | null;
}

export interface ProductSkus_productSkus_stocks_warehouse {
  __typename: "Warehouse";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface ProductSkus_productSkus_stocks {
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
  warehouse: ProductSkus_productSkus_stocks_warehouse;
}

export interface ProductSkus_productSkus_weight {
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

export interface ProductSkus_productSkus {
  __typename: "ProductVariant";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * List of tags associated with the product variant
   */
  tags: (ProductSkus_productSkus_tags | null)[] | null;
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (ProductSkus_productSkus_metadata | null)[];
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (ProductSkus_productSkus_privateMetadata | null)[];
  /**
   * List of attributes assigned to this variant.
   */
  attributes: ProductSkus_productSkus_attributes[];
  /**
   * Cost price of the variant.
   */
  costPrice: ProductSkus_productSkus_costPrice | null;
  /**
   * List of images for the product variant.
   */
  images: (ProductSkus_productSkus_images | null)[] | null;
  name: string;
  /**
   * Base price of a product variant. This field is restricted for admins. Use the
   * pricing field to get the public price for customers.
   */
  price: ProductSkus_productSkus_price | null;
  product: ProductSkus_productSkus_product;
  sku: string;
  /**
   * Stocks for the product variant.
   */
  stocks: (ProductSkus_productSkus_stocks | null)[] | null;
  trackInventory: boolean;
  weight: ProductSkus_productSkus_weight | null;
}

export interface ProductSkus {
  /**
   * Look up a productVariant by sku.
   */
  productSkus: (ProductSkus_productSkus | null)[] | null;
}

export interface ProductSkusVariables {
  sku: (string | null)[];
}
