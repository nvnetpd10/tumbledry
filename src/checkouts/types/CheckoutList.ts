/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: CheckoutList
// ====================================================

export interface CheckoutList_filterCheckouts_edges_node_metadata {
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

export interface CheckoutList_filterCheckouts_edges_node_privateMetadata {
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

export interface CheckoutList_filterCheckouts_edges_node_billingAddress_country {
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

export interface CheckoutList_filterCheckouts_edges_node_billingAddress {
  __typename: "Address";
  city: string;
  cityArea: string;
  companyName: string;
  /**
   * Shop's default country.
   */
  country: CheckoutList_filterCheckouts_edges_node_billingAddress_country;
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

export interface CheckoutList_filterCheckouts_edges_node_totalPrice_gross {
  __typename: "Money";
  /**
   * Amount of money.
   */
  amount: number;
  /**
   * Currency code.
   */
  currency: string;
}

export interface CheckoutList_filterCheckouts_edges_node_totalPrice {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: CheckoutList_filterCheckouts_edges_node_totalPrice_gross;
}

export interface CheckoutList_filterCheckouts_edges_node_user {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
  firstName: string;
  lastLogin: any | null;
}

export interface CheckoutList_filterCheckouts_edges_node {
  __typename: "CheckoutType";
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (CheckoutList_filterCheckouts_edges_node_metadata | null)[];
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (CheckoutList_filterCheckouts_edges_node_privateMetadata | null)[];
  /**
   * The ID of the object.
   */
  id: string;
  billingAddress: CheckoutList_filterCheckouts_edges_node_billingAddress | null;
  created: any;
  lastChange: any;
  /**
   * The sum of the the checkout line prices, with all the taxes,shipping costs, and discounts included.
   */
  totalPrice: CheckoutList_filterCheckouts_edges_node_totalPrice | null;
  user: CheckoutList_filterCheckouts_edges_node_user | null;
  quantity: number;
}

export interface CheckoutList_filterCheckouts_edges {
  __typename: "CheckoutTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: CheckoutList_filterCheckouts_edges_node;
}

export interface CheckoutList_filterCheckouts_pageInfo {
  __typename: "PageInfo";
  /**
   * When paginating backwards, are there more items?
   */
  hasPreviousPage: boolean;
  /**
   * When paginating forwards, are there more items?
   */
  hasNextPage: boolean;
  /**
   * When paginating backwards, the cursor to continue.
   */
  startCursor: string | null;
  /**
   * When paginating forwards, the cursor to continue.
   */
  endCursor: string | null;
}

export interface CheckoutList_filterCheckouts {
  __typename: "CheckoutTypeCountableConnection";
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
  edges: CheckoutList_filterCheckouts_edges[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: CheckoutList_filterCheckouts_pageInfo;
} 

export interface CheckoutList {
  filterCheckouts: CheckoutList_filterCheckouts | null;
}

export interface CheckoutListVariables {
  first?: number | null;
}
