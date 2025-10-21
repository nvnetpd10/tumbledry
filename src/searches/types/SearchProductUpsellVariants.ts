/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: SearchProductUpsellVariants
// ====================================================

export interface SearchProductUpsellVariants_search_edges_node_images {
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
  sortOrder: number | null;
}

export interface SearchProductUpsellVariants_search_edges_node_attributes_values {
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

export interface SearchProductUpsellVariants_search_edges_node_attributes_attribute {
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
}

export interface SearchProductUpsellVariants_search_edges_node_attributes {
  __typename: "SelectedAttribute";
  /**
   * Values of an attribute.
   */
  values: (SearchProductUpsellVariants_search_edges_node_attributes_values | null)[];
  /**
   * Name of an attribute displayed in the interface.
   */
  attribute: SearchProductUpsellVariants_search_edges_node_attributes_attribute;
}

export interface SearchProductUpsellVariants_search_edges_node_metadata {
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

export interface SearchProductUpsellVariants_search_edges_node_pricing_priceUndiscounted_gross {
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

export interface SearchProductUpsellVariants_search_edges_node_pricing_priceUndiscounted_net {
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

export interface SearchProductUpsellVariants_search_edges_node_pricing_priceUndiscounted {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: SearchProductUpsellVariants_search_edges_node_pricing_priceUndiscounted_gross;
  /**
   * Amount of money without taxes.
   */
  net: SearchProductUpsellVariants_search_edges_node_pricing_priceUndiscounted_net;
}

export interface SearchProductUpsellVariants_search_edges_node_pricing_price_gross {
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

export interface SearchProductUpsellVariants_search_edges_node_pricing_price_net {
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

export interface SearchProductUpsellVariants_search_edges_node_pricing_price {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: SearchProductUpsellVariants_search_edges_node_pricing_price_gross;
  /**
   * Amount of money without taxes.
   */
  net: SearchProductUpsellVariants_search_edges_node_pricing_price_net;
}

export interface SearchProductUpsellVariants_search_edges_node_pricing {
  __typename: "VariantPricingInfo";
  /**
   * The price without any discount.
   */
  priceUndiscounted: SearchProductUpsellVariants_search_edges_node_pricing_priceUndiscounted | null;
  /**
   * The price, with any discount subtracted.
   */
  price: SearchProductUpsellVariants_search_edges_node_pricing_price | null;
}

export interface SearchProductUpsellVariants_search_edges_node_product_weight {
  __typename: "Weight";
  /**
   * Weight value.
   */
  value: number;
}

export interface SearchProductUpsellVariants_search_edges_node_product_thumbnail {
  __typename: "Image";
  /**
   * Alt text for an image.
   */
  alt: string | null;
  /**
   * The URL of the image.
   */
  url: string;
}

export interface SearchProductUpsellVariants_search_edges_node_product {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  weight: SearchProductUpsellVariants_search_edges_node_product_weight | null;
  /**
   * The main thumbnail for a product.
   */
  thumbnail: SearchProductUpsellVariants_search_edges_node_product_thumbnail | null;
}

export interface SearchProductUpsellVariants_search_edges_node {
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
  images: (SearchProductUpsellVariants_search_edges_node_images | null)[] | null;
  /**
   * List of attributes assigned to this variant.
   */
  attributes: SearchProductUpsellVariants_search_edges_node_attributes[];
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (SearchProductUpsellVariants_search_edges_node_metadata | null)[];
  /**
   * Lists the storefront variant's pricing, the current price and discounts, only meant for displaying.
   */
  pricing: SearchProductUpsellVariants_search_edges_node_pricing | null;
  product: SearchProductUpsellVariants_search_edges_node_product;
}

export interface SearchProductUpsellVariants_search_edges {
  __typename: "ProductVariantCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: SearchProductUpsellVariants_search_edges_node;
}

export interface SearchProductUpsellVariants_search_pageInfo {
  __typename: "PageInfo";
  /**
   * When paginating forwards, the cursor to continue.
   */
  endCursor: string | null;
  /**
   * When paginating forwards, are there more items?
   */
  hasNextPage: boolean;
  /**
   * When paginating backwards, are there more items?
   */
  hasPreviousPage: boolean;
  /**
   * When paginating backwards, the cursor to continue.
   */
  startCursor: string | null;
}

export interface SearchProductUpsellVariants_search {
  __typename: "ProductVariantCountableConnection";
  edges: SearchProductUpsellVariants_search_edges[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: SearchProductUpsellVariants_search_pageInfo;
}

export interface SearchProductUpsellVariants {
  /**
   * List of product variants.
   */
  search: SearchProductUpsellVariants_search | null;
}

export interface SearchProductUpsellVariantsVariables {
  after?: string | null;
  first: number;
  query: string;
}
