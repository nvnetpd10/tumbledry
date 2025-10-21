/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL fragment: additionalNotesFragment
// ====================================================

export interface additionalNotesFragment_node_additionalNotes_edges_node {
  __typename: "AdditionalNotesType";
  /**
   * The ID of the object.
   */
  id: string;
  note: string;
}

export interface additionalNotesFragment_node_additionalNotes_edges {
  __typename: "AdditionalNotesTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: additionalNotesFragment_node_additionalNotes_edges_node | null;
  /**
   * A cursor for use in pagination
   */
  cursor: string;
}

export interface additionalNotesFragment_node_additionalNotes {
  __typename: "AdditionalNotesTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (additionalNotesFragment_node_additionalNotes_edges | null)[];
}

export interface additionalNotesFragment_node {
  __typename: "PickUpType";
  additionalNotes: additionalNotesFragment_node_additionalNotes;
}

export interface additionalNotesFragment {
  __typename: "PickUpTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: additionalNotesFragment_node;
}
