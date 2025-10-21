/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: clientList
// ====================================================

export interface clientList_userClients_edges_node_clientId {
  __typename: "Client";
  /**
   * The ID of the object.
   */
  id: string;
  clientName: string | null;
  storeUrl: string | null;
  platform: string | null;
  fullyOnBoarded: boolean | null;
}

export interface clientList_userClients_edges_node {
  __typename: "MultitenancyUserType";
  clientId: clientList_userClients_edges_node_clientId;
}

export interface clientList_userClients_edges {
  __typename: "MultitenancyUserTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: clientList_userClients_edges_node | null;
}

export interface clientList_userClients {
  __typename: "MultitenancyUserTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (clientList_userClients_edges | null)[];
}

export interface clientList {
  userClients: clientList_userClients | null;
}

export interface clientListVariables {
  userId: string;
  first?: number | null;
}
