/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ArchiveOrderFilterInput, ArchiveOrderSortingInput, ArchiveOrderStatus } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: ArchiveListQuery
// ====================================================

export interface ArchiveListQuery_archiveOrders_edges_node_metadata {
  __typename: "MetadataItem";
  /**
   * Key of a metadata item.
   */
  key: string;
  /**
   * Value of a metadata item.
   */
  value: string;
}

export interface ArchiveListQuery_archiveOrders_edges_node_user {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  lastLogin: any | null;
  email: string;
  firstName: string;
  lastName: string;
  isStaff: boolean;
  isActive: boolean;
  dateJoined: any;
  /**
   * The phone number of the user.
   */
  phone: string | null;
}

export interface ArchiveListQuery_archiveOrders_edges_node_lines {
  __typename: "ArchiveOrderLine";
  productName: string;
  quantity: number;
  productImage: string | null;
  productSku: string;
  unitPriceNetAmount: number;
  unitPriceGrossAmount: number;
}

export interface ArchiveListQuery_archiveOrders_edges_node_billingAddress_country {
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

export interface ArchiveListQuery_archiveOrders_edges_node_billingAddress {
  __typename: "Address";
  city: string;
  cityArea: string;
  companyName: string;
  /**
   * Shop's default country.
   */
  country: ArchiveListQuery_archiveOrders_edges_node_billingAddress_country;
  countryArea: string;
  firstName: string;
  /**
   * The ID of the object.
   */
  id: string;
  lastName: string;
  phone: string | null;
  postalCode: string;
  streetAddress1: string;
  streetAddress2: string;
}

export interface ArchiveListQuery_archiveOrders_edges_node_shippingAddress_country {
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

export interface ArchiveListQuery_archiveOrders_edges_node_shippingAddress {
  __typename: "Address";
  city: string;
  cityArea: string;
  companyName: string;
  /**
   * Shop's default country.
   */
  country: ArchiveListQuery_archiveOrders_edges_node_shippingAddress_country;
  countryArea: string;
  firstName: string;
  /**
   * The ID of the object.
   */
  id: string;
  lastName: string;
  phone: string | null;
  postalCode: string;
  streetAddress1: string;
  streetAddress2: string;
}

export interface ArchiveListQuery_archiveOrders_edges_node {
  __typename: "ArchiveOrderType";
  foreignOrderId: string;
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (ArchiveListQuery_archiveOrders_edges_node_metadata | null)[];
  /**
   * The ID of the object.
   */
  id: string;
  created: any;
  placedOn: any | null;
  userEmail: string;
  user: ArchiveListQuery_archiveOrders_edges_node_user | null;
  status: ArchiveOrderStatus;
  /**
   * List of archive order lines.
   */
  lines: (ArchiveListQuery_archiveOrders_edges_node_lines | null)[];
  billingAddress: ArchiveListQuery_archiveOrders_edges_node_billingAddress | null;
  shippingAddress: ArchiveListQuery_archiveOrders_edges_node_shippingAddress | null;
  totalNetAmount: number;
  totalGrossAmount: number;
  discountAmount: number;
  currency: string;
  languageCode: string;
  note: string;
}

export interface ArchiveListQuery_archiveOrders_edges {
  __typename: "ArchiveOrderTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: ArchiveListQuery_archiveOrders_edges_node | null;
  /**
   * A cursor for use in pagination
   */
  cursor: string;
}

export interface ArchiveListQuery_archiveOrders_pageInfo {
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

export interface ArchiveListQuery_archiveOrders {
  __typename: "ArchiveOrderTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (ArchiveListQuery_archiveOrders_edges | null)[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: ArchiveListQuery_archiveOrders_pageInfo;
}

export interface ArchiveListQuery {
  /**
   * List of orders.
   */
  archiveOrders: ArchiveListQuery_archiveOrders | null;
}

export interface ArchiveListQueryVariables {
  first?: number | null;
  last?: number | null;
  after?: string | null;
  before?: string | null;
  filter?: ArchiveOrderFilterInput | null;
  sort?: ArchiveOrderSortingInput | null;
}
