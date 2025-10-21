/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { WalletLogType } from "../../types/globalTypes";

// ====================================================
// GraphQL query operation: CustomerWallet
// ====================================================

export interface CustomerWallet_wallet_logs_edges_node {
  __typename: "CustomWalletLogType";
  /**
   * The ID of the object.
   */
  id: string;
  amount: number;
  created: any;
  expiry: boolean;
  reason: string;
  type: WalletLogType;
}

export interface CustomerWallet_wallet_logs_edges {
  __typename: "CustomWalletLogTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: CustomerWallet_wallet_logs_edges_node | null;
}

export interface CustomerWallet_wallet_logs_pageInfo {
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

export interface CustomerWallet_wallet_logs {
  __typename: "CustomWalletLogTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (CustomerWallet_wallet_logs_edges | null)[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: CustomerWallet_wallet_logs_pageInfo;
}

export interface CustomerWallet_wallet {
  __typename: "WalletType";
  /**
   * The ID of the object.
   */
  id: string;
  amount: number;
  logs: CustomerWallet_wallet_logs;
}

export interface CustomerWallet {
  wallet: CustomerWallet_wallet | null;
}

export interface CustomerWalletVariables {
  userId?: string | null;
  after?: string | null;
  before?: string | null;
  first?: number | null;
  last?: number | null;
  client?: string | null;
}
