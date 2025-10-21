/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { CustomerFilterInput } from "./../../../types/globalTypes";

// ====================================================
// GraphQL query operation: CUSTOMERS
// ====================================================

export interface CUSTOMERS_customers_pageInfo {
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

export interface CUSTOMERS_customers_edges_node_defaultBillingAddress_country {
  __typename: "CountryDisplay";
  /**
   * Country code.
   */
  code: string;
}

export interface CUSTOMERS_customers_edges_node_defaultBillingAddress {
  __typename: "Address";
  streetAddress1: string;
  streetAddress2: string;
  city: string;
  cityArea: string;
  postalCode: string;
  /**
   * Shop's default country.
   */
  country: CUSTOMERS_customers_edges_node_defaultBillingAddress_country;
  countryArea: string;
}

export interface CUSTOMERS_customers_edges_node_defaultShippingAddress_country {
  __typename: "CountryDisplay";
  /**
   * Country code.
   */
  code: string;
}

export interface CUSTOMERS_customers_edges_node_defaultShippingAddress {
  __typename: "Address";
  streetAddress1: string;
  streetAddress2: string;
  city: string;
  cityArea: string;
  postalCode: string;
  /**
   * Shop's default country.
   */
  country: CUSTOMERS_customers_edges_node_defaultShippingAddress_country;
  countryArea: string;
}

export interface CUSTOMERS_customers_edges_node_extraData {
  __typename: "UserExtraData";
  key: string;
  value: string;
}

export interface CUSTOMERS_customers_edges_node {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  /**
   * The phone number of the user.
   */
  phone: string | null;
  /**
   * source of customer created signup/referral/direct
   */
  source: string | null;
  isStaff: boolean;
  isActive: boolean;
  dateJoined: any;
  defaultBillingAddress: CUSTOMERS_customers_edges_node_defaultBillingAddress | null;
  defaultShippingAddress: CUSTOMERS_customers_edges_node_defaultShippingAddress | null;
  /**
   * List of order extra data's.
   */
  extraData: (CUSTOMERS_customers_edges_node_extraData | null)[] | null;
}

export interface CUSTOMERS_customers_edges {
  __typename: "UserCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: CUSTOMERS_customers_edges_node;
}

export interface CUSTOMERS_customers {
  __typename: "UserCountableConnection";
  /**
   * Pagination data for this connection.
   */
  pageInfo: CUSTOMERS_customers_pageInfo;
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
  edges: CUSTOMERS_customers_edges[];
}

export interface CUSTOMERS {
  /**
   * List of the shop's customers.
   */
  customers: CUSTOMERS_customers | null;
}

export interface CUSTOMERSVariables {
  first?: number | null;
  after?: string | null;
  filter?: CustomerFilterInput | null;
}
