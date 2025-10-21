/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { BulkActionCSVLogsFilterInput, BulkActionCSVLogsSortType } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: BulkAction
// ====================================================

export interface BulkAction_bulkAction_edges_node_user {
  __typename: "User";
  email: string;
  firstName: string;
  lastName: string;
}

export interface BulkAction_bulkAction_edges_node {
  __typename: "BulkActionCSVLogsType";
  /**
   * The ID of the object.
   */
  id: string;
  created: any;
  userEmail: string;
  description: string | null;
  apiName: string;
  user: BulkAction_bulkAction_edges_node_user | null;
  actionPerformed: string;
  contentFile: string | null;
  /**
   * The URL of field to download.
   */
  url: string | null;
  status: string | null;
}

export interface BulkAction_bulkAction_edges {
  __typename: "BulkActionCSVLogsTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: BulkAction_bulkAction_edges_node;
}

export interface BulkAction_bulkAction_pageInfo {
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

export interface BulkAction_bulkAction {
  __typename: "BulkActionCSVLogsTypeCountableConnection";
  edges: BulkAction_bulkAction_edges[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: BulkAction_bulkAction_pageInfo;
}

export interface BulkAction {
  bulkAction: BulkAction_bulkAction | null;
}

export interface BulkActionVariables {
  first?: number | null;
  last?: number | null;
  after?: string | null;
  before?: string | null;
  filter?: BulkActionCSVLogsFilterInput | null;
  sort?: BulkActionCSVLogsSortType | null;
}
