/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { SmsTemplateOrder, SmsTemplateFilterInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: SmsTemplates
// ====================================================

export interface SmsTemplates_smsTemplates_edges_node_updatedAtisEnabled {
  __typename: "Client";
  /**
   * The ID of the object.
   */
  id: string;
  clientName: string | null;
  storeUrl: string | null;
}

export interface SmsTemplates_smsTemplates_edges_node_privateMetadata {
  __typename: "MetadataItemV2";
  /**
   * Key of a metadata item.
   */
  key: string;
  /**
   * Value of a metadata item.
   */
  value: string;
}

export interface SmsTemplates_smsTemplates_edges_node_metadata {
  __typename: "MetadataItemV2";
  /**
   * Key of a metadata item.
   */
  key: string;
  /**
   * Value of a metadata item.
   */
  value: string;
}

export interface SmsTemplates_smsTemplates_edges_node {
  __typename: "SmsTemplateType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string | null;
  templateContent: string | null;
  templateType: string;
  isEnabled: boolean;
  createdAt: any;
  updatedAtisEnabled: SmsTemplates_smsTemplates_edges_node_updatedAtisEnabled | null;
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (SmsTemplates_smsTemplates_edges_node_privateMetadata | null)[];
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (SmsTemplates_smsTemplates_edges_node_metadata | null)[];
}

export interface SmsTemplates_smsTemplates_edges {
  __typename: "SmsTemplateTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: SmsTemplates_smsTemplates_edges_node;
  /**
   * A cursor for use in pagination.
   */
  cursor: string;
}

export interface SmsTemplates_smsTemplates_pageInfo {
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

export interface SmsTemplates_smsTemplates {
  __typename: "SmsTemplateTypeCountableConnection";
  edges: SmsTemplates_smsTemplates_edges[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: SmsTemplates_smsTemplates_pageInfo;
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
}

export interface SmsTemplates {
  smsTemplates: SmsTemplates_smsTemplates | null;
}

export interface SmsTemplatesVariables {
  first?: number | null;
  last?: number | null;
  after?: string | null;
  before?: string | null;
  sort?: SmsTemplateOrder | null;
  filter?: SmsTemplateFilterInput | null;
}
