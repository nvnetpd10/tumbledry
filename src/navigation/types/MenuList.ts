/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { MenuSortingInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: MenuList
// ====================================================

export interface MenuList_menusV2_edges_node_items {
  __typename: "MenuItemV2";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface MenuList_menusV2_edges_node {
  __typename: "MenuV2";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  items: (MenuList_menusV2_edges_node_items | null)[] | null;
}

export interface MenuList_menusV2_edges {
  __typename: "MenuV2CountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: MenuList_menusV2_edges_node;
}

export interface MenuList_menusV2_pageInfo {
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

export interface MenuList_menusV2 {
  __typename: "MenuV2CountableConnection";
  edges: MenuList_menusV2_edges[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: MenuList_menusV2_pageInfo;
}

export interface MenuList {
  /**
   * List of the storefront's menus.
   */
  menusV2: MenuList_menusV2 | null;
}

export interface MenuListVariables {
  first?: number | null;
  after?: string | null;
  last?: number | null;
  before?: string | null;
  sort?: MenuSortingInput | null;
}
