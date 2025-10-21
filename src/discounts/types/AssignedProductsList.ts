/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ProductFilterInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: AssignedProductsList
// ====================================================

export interface AssignedProductsList_products_pageInfo {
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

export interface AssignedProductsList_products_edges_node_thumbnail {
  __typename: "Image";
  /**
   * The URL of the image.
   */
  url: string;
}

export interface AssignedProductsList_products_edges_node_productType {
  __typename: "ProductType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface AssignedProductsList_products_edges_node_variants {
  __typename: "ProductVariant";
  sku: string;
}

export interface AssignedProductsList_products_edges_node_pricing_priceRangeUndiscounted_start_gross {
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

export interface AssignedProductsList_products_edges_node_pricing_priceRangeUndiscounted_start {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: AssignedProductsList_products_edges_node_pricing_priceRangeUndiscounted_start_gross;
}

export interface AssignedProductsList_products_edges_node_pricing_priceRangeUndiscounted_stop_gross {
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

export interface AssignedProductsList_products_edges_node_pricing_priceRangeUndiscounted_stop {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: AssignedProductsList_products_edges_node_pricing_priceRangeUndiscounted_stop_gross;
}

export interface AssignedProductsList_products_edges_node_pricing_priceRangeUndiscounted {
  __typename: "TaxedMoneyRange";
  /**
   * Lower bound of a price range.
   */
  start: AssignedProductsList_products_edges_node_pricing_priceRangeUndiscounted_start | null;
  /**
   * Upper bound of a price range.
   */
  stop: AssignedProductsList_products_edges_node_pricing_priceRangeUndiscounted_stop | null;
}

export interface AssignedProductsList_products_edges_node_pricing {
  __typename: "ProductPricingInfo";
  /**
   * The undiscounted price range of the product variants.
   */
  priceRangeUndiscounted: AssignedProductsList_products_edges_node_pricing_priceRangeUndiscounted | null;
}

export interface AssignedProductsList_products_edges_node {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  /**
   * Whether the product is in stock and visible or not.
   */
  isAvailable: boolean | null;
  isPublished: boolean | true;
  /**
   * The main thumbnail for a product.
   */
  thumbnail: AssignedProductsList_products_edges_node_thumbnail | null;
  productType: AssignedProductsList_products_edges_node_productType;
  /**
   * List of variants for the product.
   */
  variants: (AssignedProductsList_products_edges_node_variants | null)[] | null;
  /**
   * Lists the storefront product's pricing, the current price and discounts, only meant for displaying.
   */
  pricing: AssignedProductsList_products_edges_node_pricing | null;
}

export interface AssignedProductsList_products_edges {
  __typename: "ProductCountableEdge";
  /**
   * A cursor for use in pagination.
   */
  cursor: string;
  /**
   * The item at the end of the edge.
   */
  node: AssignedProductsList_products_edges_node;
}

export interface AssignedProductsList_products {
  __typename: "ProductCountableConnection";
  /**
   * Pagination data for this connection.
   */
  pageInfo: AssignedProductsList_products_pageInfo;
  edges: AssignedProductsList_products_edges[];
}

export interface AssignedProductsList {
  /**
   * List of the shop's products.
   */
  products: AssignedProductsList_products | null;
}

export interface AssignedProductsListVariables {
  filter?: ProductFilterInput | null;
  first?: number | null;
  last?: number | null;
  before?: string | null;
  after?: string | null;
}
