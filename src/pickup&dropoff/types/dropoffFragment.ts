/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { DropOffStatus, OrderStatus } from "./../../types/globalTypes";

// ====================================================
// GraphQL fragment: dropoffFragment
// ====================================================

export interface dropoffFragment_node_runner {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  firstName: string;
  lastName: string;
}

export interface dropoffFragment_node_order_user_defaultBillingAddress_country {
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

export interface dropoffFragment_node_order_user_defaultBillingAddress {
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
  country: dropoffFragment_node_order_user_defaultBillingAddress_country;
  countryArea: string;
}

export interface dropoffFragment_node_order_user {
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
  defaultBillingAddress: dropoffFragment_node_order_user_defaultBillingAddress | null;
}

export interface dropoffFragment_node_order {
  __typename: "Order";
  /**
   * The ID of the object.
   */
  id: string;
  status: OrderStatus;
  user: dropoffFragment_node_order_user | null;
}

export interface dropoffFragment_node {
  __typename: "DropOffType";
  /**
   * The ID of the object.
   */
  id: string;
  dropOffDate: any | null;
  status: DropOffStatus;
  runner: dropoffFragment_node_runner | null;
  order: dropoffFragment_node_order | null;
}

export interface dropoffFragment {
  __typename: "DropOffTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: dropoffFragment_node;
}
