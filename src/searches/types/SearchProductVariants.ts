/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: SearchProductVariants
// ====================================================

export interface SearchProductVariants_search_edges_node_product_thumbnail {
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

export interface SearchProductVariants_search_edges_node_product {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  /**
   * The main thumbnail for a product.
   */
  thumbnail: SearchProductVariants_search_edges_node_product_thumbnail | null;
}

export interface SearchProductVariants_search_edges_node {
  __typename: "ProductVariant";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  sku: string;
  product: SearchProductVariants_search_edges_node_product;
}

export interface SearchProductVariants_search_edges {
  __typename: "ProductVariantCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: SearchProductVariants_search_edges_node;
}

export interface SearchProductVariants_search_pageInfo {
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

export interface SearchProductVariants_search {
  __typename: "ProductVariantCountableConnection";
  edges: SearchProductVariants_search_edges[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: SearchProductVariants_search_pageInfo;
}

export interface SearchProductVariants {
  /**
   * List of product variants.
   */
  search: SearchProductVariants_search | null;
}

export interface SearchProductVariantsVariables {
  after?: string | null;
  first: number;
  query: string;
}
