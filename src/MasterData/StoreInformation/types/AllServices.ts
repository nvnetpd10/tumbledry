/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ServiceUnitsFilterInput, ServiceUnitsServiceType } from "./../../../types/globalTypes";

// ====================================================
// GraphQL query operation: AllServices
// ====================================================

export interface AllServices_serviceUnits_pageInfo {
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

export interface AllServices_serviceUnits_edges_node_thumbnail {
  __typename: "Image";
  /**
   * Alt text for an image.
   */
  alt: string | null;
  /**
   * The URL of the image.
   */
  url: string;
}

export interface AllServices_serviceUnits_edges_node_unit {
  __typename: "SupportedUnitsType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface AllServices_serviceUnits_edges_node_serviceUnitsClient_edges_node_store {
  __typename: "Client";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface AllServices_serviceUnits_edges_node_serviceUnitsClient_edges_node {
  __typename: "ServiceUnitsStoreType";
  store: AllServices_serviceUnits_edges_node_serviceUnitsClient_edges_node_store;
}

export interface AllServices_serviceUnits_edges_node_serviceUnitsClient_edges {
  __typename: "ServiceUnitsStoreTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: AllServices_serviceUnits_edges_node_serviceUnitsClient_edges_node | null;
}

export interface AllServices_serviceUnits_edges_node_serviceUnitsClient {
  __typename: "ServiceUnitsStoreTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (AllServices_serviceUnits_edges_node_serviceUnitsClient_edges | null)[];
}

export interface AllServices_serviceUnits_edges_node_parentService {
  __typename: "ServiceUnitsType";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface AllServices_serviceUnits_edges_node {
  __typename: "ServiceUnitsType";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * The main thumbnail Garment.
   */
  thumbnail: AllServices_serviceUnits_edges_node_thumbnail | null;
  name: string | null;
  serviceCode: string | null;
  serviceType: ServiceUnitsServiceType;
  tat: string | null;
  tatExpress: string | null;
  unit: AllServices_serviceUnits_edges_node_unit;
  serviceCharge: any | null;
  serviceUnitsClient: AllServices_serviceUnits_edges_node_serviceUnitsClient;
  parentService: AllServices_serviceUnits_edges_node_parentService | null;
}

export interface AllServices_serviceUnits_edges {
  __typename: "ServiceUnitsTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: AllServices_serviceUnits_edges_node;
}

export interface AllServices_serviceUnits {
  __typename: "ServiceUnitsTypeCountableConnection";
  /**
   * Pagination data for this connection.
   */
  pageInfo: AllServices_serviceUnits_pageInfo;
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
  edges: AllServices_serviceUnits_edges[];
}

export interface AllServices {
  serviceUnits: AllServices_serviceUnits | null;
}

export interface AllServicesVariables {
  first: number;
  storeFirst:number;
  filter?: ServiceUnitsFilterInput | null;
}
