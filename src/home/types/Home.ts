/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { OrderEventsEmailsEnum, OrderEventsEnum } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: Home
// ====================================================

export interface Home_mediumRiskOrders {
  __typename: "OrderCountableConnection";
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
}

export interface Home_highRiskOrders {
  __typename: "OrderCountableConnection";
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
}

export interface Home_productsOutOfStock {
  __typename: "ProductCountableConnection";
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
}

export interface Home_activities_edges_node_user {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
}

export interface Home_activities_edges_node {
  __typename: "OrderEvent";
  /**
   * Amount of money.
   */
  amount: number | null;
  /**
   * Composed ID of the Fulfillment.
   */
  composedId: string | null;
  /**
   * Date when event happened at in ISO 8601 format.
   */
  date: any | null;
  /**
   * Email of the customer.
   */
  email: string | null;
  /**
   * Type of an email sent to the customer.
   */
  emailType: OrderEventsEmailsEnum | null;
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * Content of the event.
   */
  message: string | null;
  /**
   * User-friendly number of an order.
   */
  orderNumber: string | null;
  /**
   * List of oversold lines names.
   */
  oversoldItems: (string | null)[] | null;
  /**
   * Number of items.
   */
  quantity: number | null;
  /**
   * Order event type.
   */
  type: OrderEventsEnum | null;
  /**
   * User who performed the action.
   */
  user: Home_activities_edges_node_user | null;
}

export interface Home_activities_edges {
  __typename: "OrderEventCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: Home_activities_edges_node;
}

export interface Home_activities {
  __typename: "OrderEventCountableConnection";
  edges: Home_activities_edges[];
}

export interface Home {
  /**
   * List of orders.
   */
  mediumRiskOrders: Home_mediumRiskOrders | null;
  /**
   * List of orders.
   */
  highRiskOrders: Home_highRiskOrders | null;
  /**
   * List of the shop's products.
   */
  productsOutOfStock: Home_productsOutOfStock | null;
  /**
   * List of activity events to display on homepage (at the moment it only contains order-events).
   */
  activities: Home_activities | null;
}
