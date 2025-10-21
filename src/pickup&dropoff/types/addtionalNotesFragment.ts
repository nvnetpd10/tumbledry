/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL fragment: addtionalNotesFragment
// ====================================================

export interface additionalNotesFragment_additionalNotes_pageInfo {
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

export interface additionalNotesFragment_additionalNotes_edges_node {
  __typename: "AdditionalNotesType";
  /**
   * The ID of the object.
   */
  id: string;
  note: string;
}

export interface additionalNotesFragment_additionalNotes_edges {
  __typename: "AdditionalNotesTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: additionalNotesFragment_additionalNotes_edges_node | null;
  /**
   * A cursor for use in pagination
   */
  cursor: string;
}

export interface additionalNotesFragment_additionalNotes {
  __typename: "AdditionalNotesTypeConnection";
  /**
   * Pagination data for this connection.
   */
  pageInfo: additionalNotesFragment_additionalNotes_pageInfo;
  /**
   * Contains the nodes in this connection.
   */
  edges: (additionalNotesFragment_additionalNotes_edges | null)[];
}

export interface addtionalNotesFragment {
  __typename: "PickUpType";
  additionalNotes: additionalNotesFragment_additionalNotes;
}
