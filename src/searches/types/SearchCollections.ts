/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: SearchCollections
// ====================================================

export interface SearchCollections_search_edges_node_products {
  __typename: "ProductCountableConnection";
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
}

export interface SearchCollections_search_edges_node {
  __typename: "Collection";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  /**
   * Whether the collection is published.
   */
  isPublished: boolean;
  /**
   * List of products in this collection.
   */
  products: SearchCollections_search_edges_node_products | null;
}

export interface SearchCollections_search_edges {
  __typename: "CollectionCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: SearchCollections_search_edges_node;
}

export interface SearchCollections_search_pageInfo {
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

export interface SearchCollections_search {
  __typename: "CollectionCountableConnection";
  edges: SearchCollections_search_edges[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: SearchCollections_search_pageInfo;
}

export interface SearchCollections {
  /**
   * List of the shop's collections.
   */
  search: SearchCollections_search | null;
}

export interface SearchCollectionsVariables {
  after?: string | null;
  first: number;
  query: string;
}
