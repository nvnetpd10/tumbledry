/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: OrdersToFulfill
// ====================================================

export interface OrdersToFulfill_ordersToFulfill {
  __typename: "OrderCountableConnection";
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
}

export interface OrdersToFulfill {
  /**
   * List of orders.
   */
  ordersToFulfill: OrdersToFulfill_ordersToFulfill | null;
}
