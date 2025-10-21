/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { WalletlogfilterInput, WalletLogType } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: walletLogs
// ====================================================

export interface walletLogs_walletLogs_edges_node_client {
  __typename: "Client";
  /**
   * The ID of the object.
   */
  id: string;
  clientName: string | null;
}

export interface walletLogs_walletLogs_edges_node_wallet_user {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface walletLogs_walletLogs_edges_node_wallet {
  __typename: "ShopifyWalletType";
  amount: number;
  user: walletLogs_walletLogs_edges_node_wallet_user;
}

export interface walletLogs_walletLogs_edges_node {
  __typename: "CustomWalletLogType";
  /**
   * The ID of the object.
   */
  id: string;
  amount: number;
  source: string | null;
  client: walletLogs_walletLogs_edges_node_client | null;
  created: any;
  reason: string;
  type: WalletLogType;
  wallet: walletLogs_walletLogs_edges_node_wallet;
}

export interface walletLogs_walletLogs_edges {
  __typename: "CustomWalletLogTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: walletLogs_walletLogs_edges_node;
}

export interface walletLogs_walletLogs_pageInfo {
  __typename: "PageInfo";
  /**
   * When paginating backwards, the cursor to continue.
   */
  startCursor: string | null;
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
}

export interface walletLogs_walletLogs {
  __typename: "CustomWalletLogTypeCountableConnection";
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
  edges: walletLogs_walletLogs_edges[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: walletLogs_walletLogs_pageInfo;
}

export interface walletLogs {
  walletLogs: walletLogs_walletLogs | null;
}

export interface walletLogsVariables {
  after?: string | null;
  before?: string | null;
  first?: number | null;
  last?: number | null;
  filter?: WalletlogfilterInput | null;
}
