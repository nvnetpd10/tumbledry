/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { OrderSortingInput, OrderFilterInput, ReportingPeriod, OrderStatusFilter } from "./globalTypes";

// ====================================================
// GraphQL query operation: OrdersDetailList
// ====================================================

export interface OrdersDetailList_orders_pageInfo {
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

export interface OrdersDetailList_orders_edges_node {
  __typename: "Order";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * User-friendly number of an order.
   */
  number: string | null;
}

export interface OrdersDetailList_orders_edges {
  __typename: "OrderCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: OrdersDetailList_orders_edges_node;
  /**
   * A cursor for use in pagination.
   */
  cursor: string;
}

export interface OrdersDetailList_orders {
  __typename: "OrderCountableConnection";
  /**
   * Pagination data for this connection.
   */
  pageInfo: OrdersDetailList_orders_pageInfo;
  edges: OrdersDetailList_orders_edges[];
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
}

export interface OrdersDetailList {
  /**
   * List of orders.
   */
  orders: OrdersDetailList_orders | null;
}

export interface OrdersDetailListVariables {
  sortBy?: OrderSortingInput | null;
  filter?: OrderFilterInput | null;
  created?: ReportingPeriod | null;
  status?: OrderStatusFilter | null;
  before?: string | null;
  after?: string | null;
  first?: number | null;
  last?: number | null;
}
