/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: CategoryProducts
// ====================================================

export interface CategoryProducts_products_edges_node_variants {
  __typename: "ProductVariant";
  sku: string;
}

export interface CategoryProducts_products_edges_node {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  /**
   * List of variants for the product.
   */
  variants: (CategoryProducts_products_edges_node_variants | null)[] | null;
}

export interface CategoryProducts_products_edges {
  __typename: "ProductCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: CategoryProducts_products_edges_node;
}

export interface CategoryProducts_products_pageInfo {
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

export interface CategoryProducts_products {
  __typename: "ProductCountableConnection";
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
  edges: CategoryProducts_products_edges[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: CategoryProducts_products_pageInfo;
}

export interface CategoryProducts {
  /**
   * List of the shop's products.
   */
  products: CategoryProducts_products | null;
}
