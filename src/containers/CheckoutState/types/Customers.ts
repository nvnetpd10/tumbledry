/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { CustomerFilterInput } from "./../../../types/globalTypes";

// ====================================================
// GraphQL query operation: Customers
// ====================================================

export interface Customers_customers_edges_node_defaultShippingAddress {
  __typename: "Address";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface Customers_customers_edges_node_defaultBillingAddress {
  __typename: "Address";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface Customers_customers_edges_node_checkout_service{
  id: string;
  name: string;
  serviceCode: string;
}

export interface Customers_customers_edges_node_checkout {
  __typename: "Checkout";
  /**
   * The checkout's token.
   */
  token: any;

  service:Customers_customers_edges_node_checkout_service
}

export interface Customers_customers_edges_node {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  defaultShippingAddress: Customers_customers_edges_node_defaultShippingAddress | null;
  defaultBillingAddress: Customers_customers_edges_node_defaultBillingAddress | null;
  /**
   * Returns the last open checkout of this user.
   */
  checkout: Customers_customers_edges_node_checkout[] | null;
  isNewCustomer: boolean;
}

export interface Customers_customers_edges {
  __typename: "UserCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: Customers_customers_edges_node;
  /**
   * A cursor for use in pagination.
   */
  cursor: string;
}

export interface Customers_customers {
  __typename: "UserCountableConnection";
  edges: Customers_customers_edges[];
}

export interface Customers {
  /**
   * List of the shop's customers.
   */
  customers: Customers_customers | null;
}

export interface CustomersVariables {
  first?: number | null;
  filter?: CustomerFilterInput | null;
  store?: string | null;
}
