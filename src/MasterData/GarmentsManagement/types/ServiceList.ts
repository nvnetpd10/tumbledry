/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: ServiceList
// ====================================================

export interface ServiceList_serviceUnits_edges_node {
  __typename: "ServiceUnitsType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string | null;
}

export interface ServiceList_serviceUnits_edges {
  __typename: "ServiceUnitsTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: ServiceList_serviceUnits_edges_node;
}

export interface ServiceList_serviceUnits {
  __typename: "ServiceUnitsTypeCountableConnection";
  edges: ServiceList_serviceUnits_edges[];
}

export interface ServiceList {
  serviceUnits: ServiceList_serviceUnits | null;
}

export interface ServiceListVariables {
  first: number;
}
