/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: ComboDetailsQuery
// ====================================================

export interface ComboDetailsQuery_combos_edges_node_variant_product_thumbnail {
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

export interface ComboDetailsQuery_combos_edges_node_variant_product_productType {
  __typename: "ProductType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface ComboDetailsQuery_combos_edges_node_variant_product {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  /**
   * The main thumbnail for a product.
   */
  thumbnail: ComboDetailsQuery_combos_edges_node_variant_product_thumbnail | null;
  /**
   * Whether the product is published.
   */
  isPublished: boolean;
  productType: ComboDetailsQuery_combos_edges_node_variant_product_productType;
}

export interface ComboDetailsQuery_combos_edges_node_variant {
  __typename: "ProductVariant";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  sku: string;
  product: ComboDetailsQuery_combos_edges_node_variant_product;
}

export interface ComboDetailsQuery_combos_edges_node_variants_pageInfo {
  __typename: "PageInfo";
  /**
   * When paginating forwards, the cursor to continue.
   */
  endCursor: string | null;
  /**
   * When paginating backwards, the cursor to continue.
   */
  startCursor: string | null;
  /**
   * When paginating forwards, are there more items?
   */
  hasNextPage: boolean;
  /**
   * When paginating backwards, are there more items?
   */
  hasPreviousPage: boolean;
}

export interface ComboDetailsQuery_combos_edges_node_variants_edges_node_product_thumbnail {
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

export interface ComboDetailsQuery_combos_edges_node_variants_edges_node_product_productType {
  __typename: "ProductType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface ComboDetailsQuery_combos_edges_node_variants_edges_node_product {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  /**
   * The main thumbnail for a product.
   */
  thumbnail: ComboDetailsQuery_combos_edges_node_variants_edges_node_product_thumbnail | null;
  /**
   * Whether the product is published.
   */
  isPublished: boolean;
  productType: ComboDetailsQuery_combos_edges_node_variants_edges_node_product_productType;
}

export interface ComboDetailsQuery_combos_edges_node_variants_edges_node {
  __typename: "ProductVariant";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  sku: string;
  product: ComboDetailsQuery_combos_edges_node_variants_edges_node_product;
}

export interface ComboDetailsQuery_combos_edges_node_variants_edges {
  __typename: "ProductVariantCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: ComboDetailsQuery_combos_edges_node_variants_edges_node;
}

export interface ComboDetailsQuery_combos_edges_node_variants {
  __typename: "ProductVariantCountableConnection";
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
  /**
   * Pagination data for this connection.
   */
  pageInfo: ComboDetailsQuery_combos_edges_node_variants_pageInfo;
  edges: ComboDetailsQuery_combos_edges_node_variants_edges[];
}

export interface ComboDetailsQuery_combos_edges_node {
  __typename: "ComboType";
  /**
   * The ID of the object.
   */
  id: string;
  createdAt: any;
  isPublished: boolean;
  publicationDate: any | null;
  variant: ComboDetailsQuery_combos_edges_node_variant;
  variants: ComboDetailsQuery_combos_edges_node_variants;
}

export interface ComboDetailsQuery_combos_edges {
  __typename: "ComboTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: ComboDetailsQuery_combos_edges_node | null;
}

export interface ComboDetailsQuery_combos_pageInfo {
  __typename: "PageInfo";
  /**
   * When paginating backwards, are there more items?
   */
  hasPreviousPage: boolean;
  /**
   * When paginating forwards, are there more items?
   */
  hasNextPage: boolean;
  /**
   * When paginating backwards, the cursor to continue.
   */
  startCursor: string | null;
  /**
   * When paginating forwards, the cursor to continue.
   */
  endCursor: string | null;
}

export interface ComboDetailsQuery_combos {
  __typename: "ComboTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (ComboDetailsQuery_combos_edges | null)[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: ComboDetailsQuery_combos_pageInfo;
}

export interface ComboDetailsQuery {
  combos: ComboDetailsQuery_combos | null;
}

export interface ComboDetailsQueryVariables {
  before?: string | null;
  after?: string | null;
  first?: number | null;
  last?: number | null;
  id?: string | null;
}
