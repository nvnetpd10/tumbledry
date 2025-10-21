/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { EmailTemplateOrder, EmailTemplateFilterInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: TemplateListQuery
// ====================================================

export interface TemplateListQuery_emailTemplates_pageInfo {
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

export interface TemplateListQuery_emailTemplates_edges_node {
  __typename: "EmailTemplateType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string | null;
  isEnabled: boolean;
  createdAt: any;
  updatedAt: any;
  sender: string;
  mailType: string;
  subject: string;
  htmlBody: string;
}

export interface TemplateListQuery_emailTemplates_edges {
  __typename: "EmailTemplateTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: TemplateListQuery_emailTemplates_edges_node;
  /**
   * A cursor for use in pagination.
   */
  cursor: string;
}

export interface TemplateListQuery_emailTemplates {
  __typename: "EmailTemplateTypeCountableConnection";
  /**
   * Pagination data for this connection.
   */
  pageInfo: TemplateListQuery_emailTemplates_pageInfo;
  edges: TemplateListQuery_emailTemplates_edges[];
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
}

export interface TemplateListQuery {
  emailTemplates: TemplateListQuery_emailTemplates | null;
}

export interface TemplateListQueryVariables {
  first?: number | null;
  last?: number | null;
  after?: string | null;
  before?: string | null;
  sort?: EmailTemplateOrder | null;
  filter?: EmailTemplateFilterInput | null;
}
