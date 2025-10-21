/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ClientFilterInput } from "./../../../types/globalTypes";

// ====================================================
// GraphQL query operation: STORELIST
// ====================================================

export interface STORELIST_clients_edges_node {
  __typename: "Client";
  /**
   * The ID of the object.
   */
  id: string;
  clientName: string | null;
  clientCode: string | null;
}

export interface STORELIST_clients_edges {
  __typename: "ClientCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: STORELIST_clients_edges_node;
}

export interface STORELIST_clients {
  __typename: "ClientCountableConnection";
  edges: STORELIST_clients_edges[];
}

export interface STORELIST {
  clients: STORELIST_clients | null;
}

export interface STORELISTVariables {
  filter?: ClientFilterInput | null;
  first?: number | null;
}
