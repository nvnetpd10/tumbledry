/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ClientFeatureFilterInput } from "./globalTypes";

// ====================================================
// GraphQL query operation: ClientFeatures
// ====================================================

export interface ClientFeatures_clientFeatures_edges_node_feature {
  __typename: "Feature";
  name: string | null;
}

export interface ClientFeatures_clientFeatures_edges_node {
  __typename: "ClientFeatureType";
  /**
   * The ID of the object.
   */
  id: string;
  feature: ClientFeatures_clientFeatures_edges_node_feature;
}

export interface ClientFeatures_clientFeatures_edges {
  __typename: "ClientFeatureTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: ClientFeatures_clientFeatures_edges_node | null;
}

export interface ClientFeatures_clientFeatures {
  __typename: "ClientFeatureTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (ClientFeatures_clientFeatures_edges | null)[];
}

export interface ClientFeatures {
  clientFeatures: ClientFeatures_clientFeatures | null;
}

export interface ClientFeaturesVariables {
  first?: number | null;
  filter?: ClientFeatureFilterInput | null;
}
