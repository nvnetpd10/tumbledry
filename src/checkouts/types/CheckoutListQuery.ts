/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { CheckoutEventsEnum } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: CheckoutListQuery
// ====================================================

export interface CheckoutListQuery_filterCheckouts_edges_node_metadata {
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

export interface CheckoutListQuery_filterCheckouts_edges_node_privateMetadata {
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

export interface CheckoutListQuery_filterCheckouts_edges_node_events_user {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
}

export interface CheckoutListQuery_filterCheckouts_edges_node_events {
  __typename: "CheckoutEvent";
  /**
   * The ID of the object.
   */
  id: string;
  date: any;
  /**
   * Checkout event type.
   */
  type: CheckoutEventsEnum | null;
  parameters: any;
  user: CheckoutListQuery_filterCheckouts_edges_node_events_user | null;
}

export interface CheckoutListQuery_filterCheckouts_edges_node_payments_edges_node {
  __typename: "Payment";
  /**
   * The ID of the object.
   */
  id: string;
  gateway: string;
  created: any;
  token: string;
}

export interface CheckoutListQuery_filterCheckouts_edges_node_payments_edges {
  __typename: "PaymentCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: CheckoutListQuery_filterCheckouts_edges_node_payments_edges_node;
}

export interface CheckoutListQuery_filterCheckouts_edges_node_payments {
  __typename: "PaymentCountableConnection";
  edges: CheckoutListQuery_filterCheckouts_edges_node_payments_edges[];
}

export interface CheckoutListQuery_filterCheckouts_edges_node_billingAddress_country {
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

export interface CheckoutListQuery_filterCheckouts_edges_node_billingAddress {
  __typename: "Address";
  city: string;
  cityArea: string;
  companyName: string;
  /**
   * Shop's default country.
   */
  country: CheckoutListQuery_filterCheckouts_edges_node_billingAddress_country;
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

export interface CheckoutListQuery_filterCheckouts_edges_node_shippingAddress_country {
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

export interface CheckoutListQuery_filterCheckouts_edges_node_shippingAddress {
  __typename: "Address";
  city: string;
  cityArea: string;
  companyName: string;
  /**
   * Shop's default country.
   */
  country: CheckoutListQuery_filterCheckouts_edges_node_shippingAddress_country;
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

export interface CheckoutListQuery_filterCheckouts_edges_node_totalPrice_gross {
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

export interface CheckoutListQuery_filterCheckouts_edges_node_totalPrice {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: CheckoutListQuery_filterCheckouts_edges_node_totalPrice_gross;
}

export interface CheckoutListQuery_filterCheckouts_edges_node_user_metadata {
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

export interface CheckoutListQuery_filterCheckouts_edges_node_user {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
  firstName: string;
  lastLogin: any | null;
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (CheckoutListQuery_filterCheckouts_edges_node_user_metadata | null)[];
}

export interface CheckoutListQuery_filterCheckouts_edges_node {
  __typename: "CheckoutType";
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (CheckoutListQuery_filterCheckouts_edges_node_metadata | null)[];
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (CheckoutListQuery_filterCheckouts_edges_node_privateMetadata | null)[];
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * The checkout's token.
   */
  token: any;
  /**
   * Email of a customer.
   */
  email: string;
  /**
   * List of events associated with the checkout.
   */
  events: (CheckoutListQuery_filterCheckouts_edges_node_events | null)[] | null;
  payments: CheckoutListQuery_filterCheckouts_edges_node_payments;
  billingAddress: CheckoutListQuery_filterCheckouts_edges_node_billingAddress | null;
  shippingAddress: CheckoutListQuery_filterCheckouts_edges_node_shippingAddress | null;
  created: any;
  lastChange: any;
  /**
   * The sum of the the checkout line prices, with all the taxes,shipping costs, and discounts included.
   */
  totalPrice: CheckoutListQuery_filterCheckouts_edges_node_totalPrice | null;
  user: CheckoutListQuery_filterCheckouts_edges_node_user | null;
  quantity: number;
}

export interface CheckoutListQuery_filterCheckouts_edges {
  __typename: "CheckoutTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: CheckoutListQuery_filterCheckouts_edges_node;
}

export interface CheckoutListQuery_filterCheckouts_pageInfo {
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

export interface CheckoutListQuery_filterCheckouts {
  __typename: "CheckoutTypeCountableConnection";
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
  edges: CheckoutListQuery_filterCheckouts_edges[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: CheckoutListQuery_filterCheckouts_pageInfo;
}

export interface CheckoutListQuery {
  filterCheckouts: CheckoutListQuery_filterCheckouts | null;
}

export interface CheckoutListQueryVariables {
  first?: number | null;
  email?: string | null;
  phone?: string | null;
  after?: string | null;
  last?: number | null;
  before?: string | null;
  start?: any | null;
  end?: any | null;
  user?: string | null;
  paymentsToken?: string | null;
  quantityGte?: number | null;
  emailNe?: string | null;
}
