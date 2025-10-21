/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { PickupFilterInput, UserStaffType, PickUpStatus, PickUpSourceInputEnum, PickupSortByInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: pickupsList
// ====================================================

export interface pickupsList_pickUps_pageInfo {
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

export interface pickupsList_pickUps_edges_node_runner_checkout_user_addresses {
  __typename: "Address";
  streetAddress1: string;
  city: string;
}

export interface pickupsList_pickUps_edges_node_runner_checkout_user {
  __typename: "User";
  firstName: string;
  lastName: string;
  /**
   * List of all user's addresses.
   */
  addresses: (pickupsList_pickUps_edges_node_runner_checkout_user_addresses | null)[] | null;
}

export interface pickupsList_pickUps_edges_node_runner_checkout {
  __typename: "Checkout";
  user: pickupsList_pickUps_edges_node_runner_checkout_user | null;
}

export interface pickupsList_pickUps_edges_node_runner {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  lastLogin: any | null;
  email: string;
  firstName: string;
  lastName: string;
  isStaff: boolean;
  isActive: boolean;
  /**
   * A note about the customer.
   */
  note: string | null;
  dateJoined: any;
  staffType: UserStaffType | null;
  /**
   * The phone number of the user.
   */
  phone: string | null;
  /**
   * Returns the last open checkout of this user.
   */
  checkout: pickupsList_pickUps_edges_node_runner_checkout | null;
  /**
   * give average value of orders done by User
   */
  averageOrderValueByUser: string | null;
  /**
   * loyalty tier of users using user extra data
   */
  loyaltyTier: string | null;
  /**
   * Wallet balance of the user.
   */
  walletBalance: any | null;
  /**
   * this is for customer created on this client
   */
  createdOn: any | null;
  /**
   * source of customer created signup/referral/direct
   */
  source: string | null;
}

export interface pickupsList_pickUps_edges_node_customer_defaultShippingAddress {
  __typename: "Address";
  streetAddress1: string;
}

export interface pickupsList_pickUps_edges_node_customer {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  lastLogin: any | null;
  email: string;
  firstName: string;
  lastName: string;
  isStaff: boolean;
  isActive: boolean;
  customerType: string;
  /**
   * The phone number of the user.
   */
  phone: string | null;
  defaultShippingAddress: pickupsList_pickUps_edges_node_customer_defaultShippingAddress | null;
}

export interface pickupsList_pickUps_edges_node_slot {
  __typename: "SlotScheduledType";
  /**
   * The ID of the object.
   */
  id: string;
  created: any;
  updated: any;
  isActive: boolean;
  date: any;
  startTime: any;
  endTime: any;
}

export interface pickupsList_pickUps_edges_node_additionalNotes_edges_node {
  __typename: "AdditionalNotesType";
  /**
   * The ID of the object.
   */
  id: string;
  note: string;
}

export interface pickupsList_pickUps_edges_node_additionalNotes_edges {
  __typename: "AdditionalNotesTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: pickupsList_pickUps_edges_node_additionalNotes_edges_node | null;
  /**
   * A cursor for use in pagination
   */
  cursor: string;
}

export interface pickupsList_pickUps_edges_node_additionalNotes {
  __typename: "AdditionalNotesTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (pickupsList_pickUps_edges_node_additionalNotes_edges | null)[];
}

export interface pickupsList_pickUps_edges_node {
  __typename: "PickUpType";
  /**
   * The ID of the object.
   */
  id: string;
  createdOn: any;
  updatedAt: any;
  runner: pickupsList_pickUps_edges_node_runner | null;
  status: PickUpStatus;
  source: PickUpSourceInputEnum | null;
  isExpress: boolean;
  customer: pickupsList_pickUps_edges_node_customer | null;
  slot: pickupsList_pickUps_edges_node_slot | null;
  additionalNotes: pickupsList_pickUps_edges_node_additionalNotes;
}

export interface pickupsList_pickUps_edges {
  __typename: "PickUpTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: pickupsList_pickUps_edges_node;
  /**
   * A cursor for use in pagination.
   */
  cursor: string;
}

export interface pickupsList_pickUps {
  __typename: "PickUpTypeCountableConnection";
  /**
   * Pagination data for this connection.
   */
  pageInfo: pickupsList_pickUps_pageInfo;
  edges: pickupsList_pickUps_edges[];
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
}

export interface pickupsList {
  pickUps: pickupsList_pickUps | null;
}

export interface pickupsListVariables {
  filter?: PickupFilterInput | null;
  first?: number | null;
  after?: string | null;
  before?: string | null;
  sortBy?: PickupSortByInput | null;
}
