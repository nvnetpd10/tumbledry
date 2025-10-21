/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL fragment: additionalNotesDropoffFragment
// ====================================================

export interface additionalNotesDropoffFragment_node_additionalNotes_edges_node {
  __typename: "DropOffAdditionalNotesType";
  /**
   * The ID of the object.
   */
  id: string;
  note: string;
}

export interface additionalNotesDropoffFragment_node_additionalNotes_edges {
  __typename: "DropOffAdditionalNotesTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: additionalNotesDropoffFragment_node_additionalNotes_edges_node | null;
  /**
   * A cursor for use in pagination
   */
  cursor: string;
}

export interface additionalNotesDropoffFragment_node_additionalNotes {
  __typename: "DropOffAdditionalNotesTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (additionalNotesDropoffFragment_node_additionalNotes_edges | null)[];
}

export interface additionalNotesDropoffFragment_node {
  __typename: "DropOffType";
  additionalNotes: additionalNotesDropoffFragment_node_additionalNotes;
}

export interface additionalNotesDropoffFragment {
  __typename: "DropOffTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: additionalNotesDropoffFragment_node;
}
