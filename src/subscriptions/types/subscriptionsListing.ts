/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: subscriptionsListing
// ====================================================

export interface subscriptionsListing_subscriptions_edges_node_user {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  firstName: string;
  lastName: string;
}

export interface subscriptionsListing_subscriptions_edges_node_product {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface subscriptionsListing_subscriptions_edges_node {
  __typename: "SubscriptionType";
  /**
   * The ID of the object.
   */
  id: string;
  user: subscriptionsListing_subscriptions_edges_node_user | null;
  product: subscriptionsListing_subscriptions_edges_node_product;
  quantity: number[];
  quantityIndex: number;
  quantityLength: number;
  startDate: any;
  endDate: any | null;
}

export interface subscriptionsListing_subscriptions_edges {
  __typename: "SubscriptionTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: subscriptionsListing_subscriptions_edges_node | null;
  /**
   * A cursor for use in pagination
   */
  cursor: string;
}

export interface subscriptionsListing_subscriptions_pageInfo {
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

export interface subscriptionsListing_subscriptions {
  __typename: "SubscriptionTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (subscriptionsListing_subscriptions_edges | null)[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: subscriptionsListing_subscriptions_pageInfo;
}

export interface subscriptionsListing {
  subscriptions: subscriptionsListing_subscriptions | null;
}

export interface subscriptionsListingVariables {
  before?: string | null;
  after?: string | null;
  first?: number | null;
  last?: number | null;
  id?: string | null;
  user?: string | null;
  product?: string | null;
}
