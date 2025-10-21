/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ExportFileFilterInput, ExportFileSortingInput, JobStatusEnum } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: ExportListQuery
// ====================================================

export interface ExportListQuery_exportFiles_pageInfo {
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

export interface ExportListQuery_exportFiles_edges_node_user {
  __typename: "User";
  firstName: string;
  lastName: string;
  email: string;
}

export interface ExportListQuery_exportFiles_edges_node {
  __typename: "ExportFile";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * Created date time of job in ISO 8601 format.
   */
  createdAt: any;
  /**
   * Job status.
   */
  status: JobStatusEnum;
  /**
   * Date time of job last update in ISO 8601 format.
   */
  updatedAt: any;
  /**
   * The URL of field to download.
   */
  url: string | null;
  user: ExportListQuery_exportFiles_edges_node_user | null;
}

export interface ExportListQuery_exportFiles_edges {
  __typename: "ExportFileCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: ExportListQuery_exportFiles_edges_node;
  /**
   * A cursor for use in pagination.
   */
  cursor: string;
}

export interface ExportListQuery_exportFiles {
  __typename: "ExportFileCountableConnection";
  /**
   * Pagination data for this connection.
   */
  pageInfo: ExportListQuery_exportFiles_pageInfo;
  edges: ExportListQuery_exportFiles_edges[];
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
}

export interface ExportListQuery {
  /**
   * List of export files.
   */
  exportFiles: ExportListQuery_exportFiles | null;
}

export interface ExportListQueryVariables {
  first?: number | null;
  last?: number | null;
  after?: string | null;
  before?: string | null;
  filter?: ExportFileFilterInput | null;
  sort?: ExportFileSortingInput | null;
}
