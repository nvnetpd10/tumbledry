/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: MeasurementUnits
// ====================================================

export interface MeasurementUnits_supportedUnits_edges_node {
  __typename: "SupportedUnitsType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface MeasurementUnits_supportedUnits_edges {
  __typename: "SupportedUnitsTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: MeasurementUnits_supportedUnits_edges_node | null;
}

export interface MeasurementUnits_supportedUnits {
  __typename: "SupportedUnitsTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (MeasurementUnits_supportedUnits_edges | null)[];
}

export interface MeasurementUnits {
  supportedUnits: MeasurementUnits_supportedUnits | null;
}

export interface MeasurementUnitsVariables {
  first?: number | null;
}
