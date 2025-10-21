/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: PushAllToWareIQ
// ====================================================

export interface PushAllToWareIQ_pushAllToWareiq_pushedOrders {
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

export interface PushAllToWareIQ_pushAllToWareiq_failedOrders {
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

export interface PushAllToWareIQ_pushAllToWareiq {
  __typename: "PushAllToWareIq";
  /**
   * List of pushed orders.
   */
  pushedOrders: (PushAllToWareIQ_pushAllToWareiq_pushedOrders | null)[] | null;
  /**
   * List of pushed orders.
   */
  failedOrders: (PushAllToWareIQ_pushAllToWareiq_failedOrders | null)[] | null;
}

export interface PushAllToWareIQ {
  /**
   * Push or sync all unsynced orders to wareiq
   */
  pushAllToWareiq: PushAllToWareIQ_pushAllToWareiq | null;
}
