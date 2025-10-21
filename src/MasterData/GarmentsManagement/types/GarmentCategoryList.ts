/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: GarmentCategoryList
// ====================================================

export interface GarmentCategoryList_garmentCategories_edges_node {
  __typename: "GarmentCategoryType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface GarmentCategoryList_garmentCategories_edges {
  __typename: "GarmentCategoryTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: GarmentCategoryList_garmentCategories_edges_node | null;
}

export interface GarmentCategoryList_garmentCategories {
  __typename: "GarmentCategoryTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (GarmentCategoryList_garmentCategories_edges | null)[];
}

export interface GarmentCategoryList {
  garmentCategories: GarmentCategoryList_garmentCategories | null;
}

export interface GarmentCategoryListVariables {
  first: number;
}
