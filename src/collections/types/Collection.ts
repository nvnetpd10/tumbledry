/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: Collection
// ====================================================

export interface Collection_collection {
  __typename: "Collection";
  /**
   * The ID of the object.
   */
  id: string;
  slug: string;
}

export interface Collection {
  /**
   * Look up a collection by ID.
   */
  collection: Collection_collection | null;
}

export interface CollectionVariables {
  id?: string | null;
  slug?: string | null;
}
