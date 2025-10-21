/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ApiCallsFilterInput, ApiCallsSortType } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: AdminLogList
// ====================================================

export interface AdminLogList_apiCalls_pageInfo {
  __typename: "PageInfo";
  /**
   * When paginating forwards, are there more items?
   */
  hasNextPage: boolean;
  /**
   * When paginating forwards, the cursor to continue.
   */
  endCursor: string | null;
  /**
   * When paginating backwards, are there more items?
   */
  hasPreviousPage: boolean;
  /**
   * When paginating backwards, the cursor to continue.
   */
  startCursor: string | null;
}

export interface AdminLogList_apiCalls_edges_node_user {
  __typename: "User";
  firstName: string;
  lastName: string;
}

export interface AdminLogList_apiCalls_edges_node {
  __typename: "ApiCallsType";
  created: any;
  userEmail: string;
  user: AdminLogList_apiCalls_edges_node_user | null;
  apiName: string;
  actionPerformed: string;
  description: string | null;
  /**
   * The ID of the object.
   */
  id: string;
}

export interface AdminLogList_apiCalls_edges {
  __typename: "ApiCallsTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: AdminLogList_apiCalls_edges_node;
}

export interface AdminLogList_apiCalls {
  __typename: "ApiCallsTypeCountableConnection";
  /**
   * Pagination data for this connection.
   */
  pageInfo: AdminLogList_apiCalls_pageInfo;
  edges: AdminLogList_apiCalls_edges[];
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
}

export interface AdminLogList {
  apiCalls: AdminLogList_apiCalls | null;
}

export interface AdminLogListVariables {
  first?: number | null;
  after?: string | null;
  last?: number | null;
  before?: string | null;
  filter?: ApiCallsFilterInput | null;
  sort?: ApiCallsSortType | null;
}
