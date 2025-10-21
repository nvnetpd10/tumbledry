/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { WalletLogType,WalletLogfilterInput } from "../../types/globalTypes";

// ====================================================
// GraphQL query operation: StoreCreditWallet
// ====================================================

export interface StoreCreditWallet_wallet_logs_edges_node {
  __typename: "StoreCreditWalletLogType";
  /**
   * The ID of the object.
   */
  id: string;
  amount: number;
  created: any;
  expiry: boolean;
  reason: string;
  wallet: StoreCreditWallet_wallet | null;
  type: WalletLogType;
}

export interface StoreCreditWallet_wallet_logs_edges {
  __typename: "StoreCreditWalletLogTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: StoreCreditWallet_wallet_logs_edges_node;
}

export interface StoreCreditWallet_wallet_logs_pageInfo {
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

export interface StoreCreditWallet_wallet_logs {
  __typename: "CustomWalletLogTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (StoreCreditWallet_wallet_logs_edges | null)[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: StoreCreditWallet_wallet_logs_pageInfo;
}

export interface StoreCreditWallet_wallet {
  __typename: "WalletType";
  /**
   * The ID of the object.
   */
  amount: number;
  user:StoreCreditWalletVariables;
  logs: StoreCreditWallet_wallet_logs;
}

export interface StoreCreditWallet {
  wallet: StoreCreditWallet_wallet_logs | null;
}

export interface StoreCreditWalletVariables {
  email?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  filter?: WalletLogfilterInput | null;
}

// transaction logs newUI interface
export interface TransactionLogsNewUI {
  customers?: [] | any 
  name?: string;
  avatar?: string;
  email?: string;
  phone?: string;
  noOfOrders?: string;
  createdAt?: string;
  createdAt2?: string;
  cbExpiry?:string;
  
}
