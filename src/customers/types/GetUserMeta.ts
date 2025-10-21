/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { UserMetaAccess, UserMetaUserType } from "../../types/globalTypes";

// ====================================================
// GraphQL query operation: GetUserMeta
// ====================================================

export interface GetUserMeta_userMeta_edges_node_user {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface GetUserMeta_userMeta_edges_node_company {
  __typename: "CompanyType";
  /**
   * The ID of the object.
   */
  id: string;
  companyName: string | null;
}

export interface GetUserMeta_userMeta_edges_node {
  __typename: "UserMetaType";
  /**
   * The ID of the object.
   */
  id: string;
  user: GetUserMeta_userMeta_edges_node_user | null;
  access: UserMetaAccess | null;
  company: GetUserMeta_userMeta_edges_node_company | null;
  department: string | null;
  designation: string | null;
  isApproved: boolean;
  userType: UserMetaUserType | null;
}

export interface GetUserMeta_userMeta_edges {
  __typename: "UserMetaTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: GetUserMeta_userMeta_edges_node | null;
}

export interface GetUserMeta_userMeta {
  __typename: "UserMetaTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (GetUserMeta_userMeta_edges | null)[];
}

export interface GetUserMeta {
  userMeta: GetUserMeta_userMeta | null;
}

export interface GetUserMetaVariables {
  before?: string | null;
  after?: string | null;
  first?: number | null;
  last?: number | null;
  id?: string | null;
  companyId?: string | null;
  userType?: string | null;
  userId?: string | null;
}
