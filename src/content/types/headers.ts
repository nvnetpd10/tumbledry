/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: headers
// ====================================================

export interface headers_headers_edges_node {
  __typename: "HeaderType";
  text: string;
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface headers_headers_edges {
  __typename: "HeaderTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: headers_headers_edges_node | null;
}

export interface headers_headers {
  __typename: "HeaderTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (headers_headers_edges | null)[];
}

export interface headers {
  headers: headers_headers | null;
}
