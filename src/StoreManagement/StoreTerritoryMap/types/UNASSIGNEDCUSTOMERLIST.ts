/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: UNASSIGNEDCUSTOMERLIST
// ====================================================

export interface UNASSIGNEDCUSTOMERLIST_customersUnassignedStore_pageInfo {
  __typename: "PageInfo";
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
  /**
   * When paginating forwards, the cursor to continue.
   */
  endCursor: string | null;
}

export interface UNASSIGNEDCUSTOMERLIST_customersUnassignedStore_edges_node_coordinates {
  __typename: "UserCoordinates";
  lat: number | null;
  lng: number | null;
}

export interface UNASSIGNEDCUSTOMERLIST_customersUnassignedStore_edges_node {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
  coordinates: UNASSIGNEDCUSTOMERLIST_customersUnassignedStore_edges_node_coordinates | null;
}

export interface UNASSIGNEDCUSTOMERLIST_customersUnassignedStore_edges {
  __typename: "UserCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: UNASSIGNEDCUSTOMERLIST_customersUnassignedStore_edges_node;
}

export interface UNASSIGNEDCUSTOMERLIST_customersUnassignedStore {
  __typename: "UserCountableConnection";
  /**
   * Pagination data for this connection.
   */
  pageInfo: UNASSIGNEDCUSTOMERLIST_customersUnassignedStore_pageInfo;
  edges: UNASSIGNEDCUSTOMERLIST_customersUnassignedStore_edges[];
}

export interface UNASSIGNEDCUSTOMERLIST {
  /**
   * List of the shop's customers.
   */
  customersUnassignedStore: UNASSIGNEDCUSTOMERLIST_customersUnassignedStore | null;
}

export interface UNASSIGNEDCUSTOMERLISTVariables {
  first?: number | null;
  after?: string | null;
}
