/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { DropOffStatusInputEnum, DropOffStatus, OrderStatus } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: updatedrops
// ====================================================

export interface updatedrops_dropOffUpdate_dropOff_additionalNotes_edges_node {
  __typename: "DropOffAdditionalNotesType";
  note: string;
}

export interface updatedrops_dropOffUpdate_dropOff_additionalNotes_edges {
  __typename: "DropOffAdditionalNotesTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: updatedrops_dropOffUpdate_dropOff_additionalNotes_edges_node | null;
}

export interface updatedrops_dropOffUpdate_dropOff_additionalNotes {
  __typename: "DropOffAdditionalNotesTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (updatedrops_dropOffUpdate_dropOff_additionalNotes_edges | null)[];
}

export interface updatedrops_dropOffUpdate_dropOff_order_user {
  __typename: "User";
  firstName: string;
}

export interface updatedrops_dropOffUpdate_dropOff_order {
  __typename: "Order";
  status: OrderStatus;
  user: updatedrops_dropOffUpdate_dropOff_order_user | null;
}

export interface updatedrops_dropOffUpdate_dropOff_runner {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  firstName: string;
  lastName: string;
}

export interface updatedrops_dropOffUpdate_dropOff {
  __typename: "DropOffType";
  dropOffDate: any | null;
  status: DropOffStatus;
  additionalNotes: updatedrops_dropOffUpdate_dropOff_additionalNotes;
  order: updatedrops_dropOffUpdate_dropOff_order | null;
  runner: updatedrops_dropOffUpdate_dropOff_runner | null;
}

export interface updatedrops_dropOffUpdate_dropOffErrors {
  __typename: "DropOffError";
  /**
   * The error message.
   */
  message: string | null;
}

export interface updatedrops_dropOffUpdate {
  __typename: "DropOffUpdate";
  dropOff: updatedrops_dropOffUpdate_dropOff | null;
  dropOffErrors: updatedrops_dropOffUpdate_dropOffErrors[];
}

export interface updatedrops {
  /**
   * Update a DropOff.
   */
  dropOffUpdate: updatedrops_dropOffUpdate | null;
}

export interface updatedropsVariables {
  id?: string | null;
  order: string;
  runner?: string | null;
  status?: DropOffStatusInputEnum | null;
  dropOffDate?: any | null;
}
