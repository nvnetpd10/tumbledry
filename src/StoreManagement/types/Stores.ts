/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ClientFilterInput, ClientOrder, StoreSubscriptionSubscriptionType, StoreSubscriptionStatus, ClientStatus } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: Stores
// ====================================================

export interface Stores_clients_edges_node_subscription {
  __typename: "StoreSubscriptionType";
  name: string;
  subscriptionType: StoreSubscriptionSubscriptionType;
  priceAmount: number;
  status: StoreSubscriptionStatus;
}

export interface Stores_clients_edges_node_storeAddress {
  __typename: "Address";
  city: string;
}

export interface Stores_clients_edges_node {
  __typename: "Client";
  /**
   * The ID of the object.
   */
  id: string;
  clientName: string | null;
  clientCode: string | null;
  subscription: Stores_clients_edges_node_subscription | null;
  status: ClientStatus;
  storeOwner: string | null;
  actionableStatus: (string | null)[] | null;
  totalCustomers: number | null;
  storeAddress: Stores_clients_edges_node_storeAddress | null;
}

export interface Stores_clients_edges {
  __typename: "ClientCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: Stores_clients_edges_node;
}

export interface Stores_clients_pageInfo {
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

export interface Stores_clients {
  __typename: "ClientCountableConnection";
  edges: Stores_clients_edges[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: Stores_clients_pageInfo;
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
}

export interface Stores {
  clients: Stores_clients | null;
}

export interface StoresVariables {
  first?: number | null;
  after?: string | null;
  last?: number | null;
  before?: string | null;
  filter?: ClientFilterInput | null;
  sortBy?: ClientOrder | null;
}
