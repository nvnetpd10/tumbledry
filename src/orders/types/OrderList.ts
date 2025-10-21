/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { OrderFilterInput, OrderSortingInput, PaymentChargeStatusEnum, OrderStatus } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: OrderList
// ====================================================

export interface OrderList_orders_edges_node_billingAddress_country {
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

export interface OrderList_orders_edges_node_billingAddress {
  __typename: "Address";
  city: string;
  cityArea: string;
  companyName: string;
  /**
   * Shop's default country.
   */
  country: OrderList_orders_edges_node_billingAddress_country;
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

export interface OrderList_orders_edges_node_payments {
  __typename: "Payment";
  gateway: string;
}

export interface OrderList_orders_edges_node_privateMetadata {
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

export interface OrderList_orders_edges_node_voucher {
  __typename: "Voucher";
  code: string;
}

export interface OrderList_orders_edges_node_metadata {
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


export interface OrderList_orders_edges_node_fulfillments {
  __typename: "Fulfillment";
  /**
   * Key of a metadata item.
   */
   trackingNumber: string
  /**
   * Value of a metadata item.
   */
  
}

export interface OrderList_orders_edges_node_total_gross {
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

export interface OrderList_orders_edges_node_total {
  __typename: "TaxedMoney";
  /**
   * Amount of money including taxes.
   */
  gross: OrderList_orders_edges_node_total_gross;
}

export interface OrderList_orders_edges_node {
  __typename: "Order";
  billingAddress: OrderList_orders_edges_node_billingAddress | null;
  created: any;
  /**
   * The ID of the object.
   */
  id: string;


  fulfillments: OrderList_orders_edges_node_fulfillments | null;
  /**
   * User-friendly number of an order.
   */
  number: string | null;
  /**
   * List of payments for the order.
   */
  payments: (OrderList_orders_edges_node_payments | null)[] | null;
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (OrderList_orders_edges_node_privateMetadata | null)[];
  voucher: OrderList_orders_edges_node_voucher | null;
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (OrderList_orders_edges_node_metadata | null)[];

  
  /**
   * Internal payment status.
   */
  paymentStatus: PaymentChargeStatusEnum | null;
  status: OrderStatus;
  /**
   * Total amount of the order.
   */
  total: OrderList_orders_edges_node_total | null;
  /**
   * Email address of the customer.
   */
  userEmail: string | null;
  tags: any;
  client:any;
}

export interface OrderList_orders_edges {
  __typename: "OrderCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: OrderList_orders_edges_node;
}

export interface OrderList_orders_pageInfo {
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

export interface OrderList_orders {
  __typename: "OrderCountableConnection";
  edges: OrderList_orders_edges[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: OrderList_orders_pageInfo;
}

export interface OrderList {
  [x: string]: any;
  /**
   * List of orders.
   */
  orders: OrderList_orders | null;
}

export interface OrderListVariables {
  first?: number | null;
  after?: string | null;
  last?: number | null;
  before?: string | null;
  filter?: OrderFilterInput | null;
  sort?: OrderSortingInput | null;
}
