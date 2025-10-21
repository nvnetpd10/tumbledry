/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: Hostings
// ====================================================

export interface Hostings_hostings_edges_node {
  __typename: "HostingType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  image: string | null;
  /**
   * The URL of the image
   */
  imageUrl: string | null;
}

export interface Hostings_hostings_edges {
  __typename: "HostingTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: Hostings_hostings_edges_node | null;
  /**
   * A cursor for use in pagination
   */
  cursor: string;
}

export interface Hostings_hostings_pageInfo {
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

export interface Hostings_hostings {
  __typename: "HostingTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (Hostings_hostings_edges | null)[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: Hostings_hostings_pageInfo;
}

export interface Hostings {
  hostings: Hostings_hostings | null;
}

export interface HostingsVariables {
  first?: number | null;
  after?: string | null;
  last?: number | null;
  before?: string | null;
}
