/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { UserStaffType, PickUpStatus } from "./../../types/globalTypes";

// ====================================================
// GraphQL fragment: pickupfragment
// ====================================================

export interface pickupfragment_node_runner_checkout_user_addresses {
  __typename: "Address";
  streetAddress1: string;
  city: string;
}

export interface pickupfragment_node_runner_checkout_user {
  __typename: "User";
  firstName: string;
  lastName: string;
  /**
   * List of all user's addresses.
   */
  addresses: (pickupfragment_node_runner_checkout_user_addresses | null)[] | null;
}

export interface pickupfragment_node_runner_checkout {
  __typename: "Checkout";
  user: pickupfragment_node_runner_checkout_user | null;
}

export interface pickupfragment_node_runner {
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
  checkout: pickupfragment_node_runner_checkout | null;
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

export interface pickupfragment_node_customer_defaultShippingAddress {
  __typename: "Address";
  streetAddress1: string;
}

export interface pickupfragment_node_customer {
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
   * The phone number of the user.
   */
  phone: string | null;
  defaultShippingAddress: pickupfragment_node_customer_defaultShippingAddress | null;
}

export interface pickupfragment_node_slot {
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

export interface pickupfragment_node {
  __typename: "PickUpType";
  /**
   * The ID of the object.
   */
  id: string;
  createdOn: any;
  updatedAt: any;
  runner: pickupfragment_node_runner | null;
  status: PickUpStatus;
  isExpress: boolean;
  customer: pickupfragment_node_customer | null;
  slot: pickupfragment_node_slot | null;
}

export interface pickupfragment {
  __typename: "PickUpTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: pickupfragment_node;
}
