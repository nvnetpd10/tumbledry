/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { DropOffFilterInput, DropOffStatus, OrderStatus, PickupSortByInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: dropOffList
// ====================================================

export interface dropOffList_dropOffs_pageInfo {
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

export interface dropOffList_dropOffs_edges_node_runner {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  firstName: string;
  lastName: string;
}

export interface dropOffList_dropOffs_edges_node_order_user_defaultBillingAddress_country {
  __typename: "CountryDisplay";
  /**
   * Country code.
   */
  code: string;
  /**
   * Country name.
   */
  country: string;
}

export interface dropOffList_dropOffs_edges_node_order_user_defaultBillingAddress {
  __typename: "Address";
  firstName: string;
  lastName: string;
  streetAddress1: string;
  streetAddress2: string;
  city: string;
  cityArea: string;
  postalCode: string;
  /**
   * Shop's default country.
   */
  country: dropOffList_dropOffs_edges_node_order_user_defaultBillingAddress_country;
  countryArea: string;
}

export interface dropOffList_dropOffs_edges_node_order_user {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
  /**
   * The phone number of the user.
   */
  phone: string | null;
  firstName: string;
  lastName: string;
  defaultBillingAddress: dropOffList_dropOffs_edges_node_order_user_defaultBillingAddress | null;
}

export interface dropOffList_dropOffs_edges_node_order {
  __typename: "Order";
  /**
   * The ID of the object.
   */
  id: string;
  status: OrderStatus;
  user: dropOffList_dropOffs_edges_node_order_user | null;
}

export interface dropOffList_dropOffs_edges_node_additionalNotes_edges_node {
  __typename: "DropOffAdditionalNotesType";
  /**
   * The ID of the object.
   */
  id: string;
  note: string;
}

export interface dropOffList_dropOffs_edges_node_additionalNotes_edges {
  __typename: "DropOffAdditionalNotesTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: dropOffList_dropOffs_edges_node_additionalNotes_edges_node | null;
  /**
   * A cursor for use in pagination
   */
  cursor: string;
}

export interface dropOffList_dropOffs_edges_node_additionalNotes {
  __typename: "DropOffAdditionalNotesTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (dropOffList_dropOffs_edges_node_additionalNotes_edges | null)[];
}

export interface dropOffList_dropOffs_edges_node {
  __typename: "DropOffType";
  /**
   * The ID of the object.
   */
  id: string;
  dropOffDate: any | null;
  status: DropOffStatus;
  runner: dropOffList_dropOffs_edges_node_runner | null;
  order: dropOffList_dropOffs_edges_node_order | null;
  additionalNotes: dropOffList_dropOffs_edges_node_additionalNotes;
}

export interface dropOffList_dropOffs_edges {
  __typename: "DropOffTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: dropOffList_dropOffs_edges_node;
  /**
   * A cursor for use in pagination.
   */
  cursor: string;
}

export interface dropOffList_dropOffs {
  __typename: "DropOffTypeCountableConnection";
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
  /**
   * Pagination data for this connection.
   */
  pageInfo: dropOffList_dropOffs_pageInfo;
  edges: dropOffList_dropOffs_edges[];
}

export interface dropOffList {
  dropOffs: dropOffList_dropOffs | null;
}

export interface dropOffListVariables {
  filter?: DropOffFilterInput | null;
  first?: number | null;
  after?: string | null;
  before?: string | null;
  sortBy?: PickupSortByInput | null;
}
