/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: categoriesListing
// ====================================================

export interface categoriesListing_garmentCategories_edges_node {
  __typename: "GarmentCategoryType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface categoriesListing_garmentCategories_edges {
  __typename: "GarmentCategoryTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: categoriesListing_garmentCategories_edges_node | null;
}

export interface categoriesListing_garmentCategories {
  __typename: "GarmentCategoryTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (categoriesListing_garmentCategories_edges | null)[];
}

export interface categoriesListing {
  garmentCategories: categoriesListing_garmentCategories | null;
}

export interface GarmentCategoryFilterInput {
  id?: string | null,
  garmentService?: (string | null)[] | null;
}

export interface categoriesListingVariables {
  first?: number | null;
  filter?: GarmentCategoryFilterInput
}
