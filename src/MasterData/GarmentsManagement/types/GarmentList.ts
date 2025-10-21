/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { GarmentFilterInput } from "./../../../types/globalTypes";

// ====================================================
// GraphQL query operation: GarmentList
// ====================================================

export interface GarmentList_garments_pageInfo {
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

export interface GarmentList_garments_edges_node {
  __typename: "GarmentType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface GarmentList_garments_edges {
  __typename: "GarmentTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: GarmentList_garments_edges_node;
  /**
   * A cursor for use in pagination.
   */
  cursor: string;
}

export interface GarmentList_garments {
  __typename: "GarmentTypeCountableConnection";
  /**
   * Pagination data for this connection.
   */
  pageInfo: GarmentList_garments_pageInfo;
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
  edges: GarmentList_garments_edges[];
}

export interface GarmentList {
  garments: GarmentList_garments | null;
}

export interface GarmentListVariables {
  first?: number | null;
  filter?: GarmentFilterInput | null;
}
