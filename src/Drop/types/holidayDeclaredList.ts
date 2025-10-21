/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { HolidayFilterInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: holidayDeclaredList
// ====================================================

export interface holidayDeclaredList_holidayDeclaredList_edges_node {
  __typename: "HolidayType";
  /**
   * The ID of the object.
   */
  id: string;
  fromDate: any;
  toDate: any;
  reason: string;
}

export interface holidayDeclaredList_holidayDeclaredList_edges {
  __typename: "HolidayTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: holidayDeclaredList_holidayDeclaredList_edges_node | null;
}

export interface holidayDeclaredList_holidayDeclaredList {
  __typename: "HolidayTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (holidayDeclaredList_holidayDeclaredList_edges | null)[];
}

export interface holidayDeclaredList {
  holidayDeclaredList: holidayDeclaredList_holidayDeclaredList | null;
}

export interface holidayDeclaredListVariables {
  first?: number | null;
  filter?: HolidayFilterInput | null;
  client?: string | null;
}
