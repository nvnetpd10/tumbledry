/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { TerritoryStatus } from "./../../../types/globalTypes";

// ====================================================
// GraphQL query operation: TerritoryList
// ====================================================

export interface TerritoryList_territories_pageInfo {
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

export interface TerritoryList_territories_edges_node_store {
  __typename: "Client";
  /**
   * The ID of the object.
   */
  id: string;
  clientName: string | null;
  clientCode: string | null;
}

export interface TerritoryList_territories_edges_node_polygons_edges_node_store {
  __typename: "Client";
  clientCode: string | null;
}

export interface TerritoryList_territories_edges_node_polygons_edges_node_territory {
  __typename: "TerritoryType";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface TerritoryList_territories_edges_node_polygons_edges_node_coordinates {
  __typename: "CoordinatesType";
  lat: number | null;
  lng: number | null;
}

export interface TerritoryList_territories_edges_node_polygons_edges_node_customers_coordinates {
  __typename: "UserCoordinates";
  lat: number | null;
  lng: number | null;
}

export interface TerritoryList_territories_edges_node_polygons_edges_node_customers_addresses {
  __typename: "Address";
  streetAddress1: string;
  city: string;
  postalCode: string;
}

export interface TerritoryList_territories_edges_node_polygons_edges_node_customers {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
  firstName: string;
  coordinates: TerritoryList_territories_edges_node_polygons_edges_node_customers_coordinates | null;
  lastName: string;
  /**
   * The phone number of the user.
   */
  phone: string | null;
  /**
   * List of all user's addresses.
   */
  addresses: (TerritoryList_territories_edges_node_polygons_edges_node_customers_addresses | null)[] | null;
}

export interface TerritoryList_territories_edges_node_polygons_edges_node {
  __typename: "PolygonsType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string | null;
  store: TerritoryList_territories_edges_node_polygons_edges_node_store | null;
  description: string | null;
  territory: TerritoryList_territories_edges_node_polygons_edges_node_territory;
  coordinates: (TerritoryList_territories_edges_node_polygons_edges_node_coordinates | null)[] | null;
  customers: (TerritoryList_territories_edges_node_polygons_edges_node_customers | null)[] | null;
}

export interface TerritoryList_territories_edges_node_polygons_edges {
  __typename: "PolygonsTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: TerritoryList_territories_edges_node_polygons_edges_node;
}

export interface TerritoryList_territories_edges_node_polygons {
  __typename: "PolygonsTypeCountableConnection";
  edges: TerritoryList_territories_edges_node_polygons_edges[];
}

export interface TerritoryList_territories_edges_node {
  __typename: "TerritoryType";
  /**
   * The ID of the object.
   */
  id: string;
  store: (TerritoryList_territories_edges_node_store | null)[] | null;
  name: string | null;
  status: TerritoryStatus;
  polygons: TerritoryList_territories_edges_node_polygons;
}

export interface TerritoryList_territories_edges {
  __typename: "TerritoryTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: TerritoryList_territories_edges_node;
}

export interface TerritoryList_territories {
  __typename: "TerritoryTypeCountableConnection";
  /**
   * Pagination data for this connection.
   */
  pageInfo: TerritoryList_territories_pageInfo;
  edges: TerritoryList_territories_edges[];
}

export interface TerritoryList {
  territories: TerritoryList_territories | null;
}

export interface TerritoryListVariables {
  first?: number | null;
  after?: string | null;
}
