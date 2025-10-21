/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: userExtradata
// ====================================================

export interface userExtradata_birthday_edges_node {
  __typename: "UserExtraData";
  /**
   * The ID of the object.
   */
  id: string;
  key: string;
  value: string;
}

export interface userExtradata_birthday_edges {
  __typename: "UserExtraDataCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: userExtradata_birthday_edges_node;
}

export interface userExtradata_birthday {
  __typename: "UserExtraDataCountableConnection";
  edges: userExtradata_birthday_edges[];
}

export interface userExtradata_anniversary_edges_node {
  __typename: "UserExtraData";
  /**
   * The ID of the object.
   */
  id: string;
  key: string;
  value: string;
}

export interface userExtradata_anniversary_edges {
  __typename: "UserExtraDataCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: userExtradata_anniversary_edges_node;
}

export interface userExtradata_anniversary {
  __typename: "UserExtraDataCountableConnection";
  edges: userExtradata_anniversary_edges[];
}

export interface userExtradata {
  birthday: userExtradata_birthday | null;
  anniversary: userExtradata_anniversary | null;
}

export interface userExtradataVariables {
  id: string;
  first?: number | null;
  user: string;
}
