/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: Clients
// ====================================================

export interface Clients_clients_edges_node {
  __typename: "Client";
  /**
   * The ID of the object.
   */
  id: string;
  clientName: string | null;
}

export interface Clients_clients_edges {
  __typename: "ClientCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: Clients_clients_edges_node;
}

export interface Clients_clients {
  __typename: "ClientCountableConnection";
  edges: Clients_clients_edges[];
}

export interface Clients {
  clients: Clients_clients | null;
}

export interface ClientsVariables {
  first?: number | null;
}
