/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { WhatsappTemplateOrder, WhatsappTemplateFilterInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: WhatsappTemplate
// ====================================================

export interface WhatsappTemplate_whatsappTemplates_edges_node_client {
  __typename: "Client";
  /**
   * The ID of the object.
   */
  id: string;
  clientName: string | null;
  storeUrl: string | null;
}

export interface WhatsappTemplate_whatsappTemplates_edges_node_privateMetadata {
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

export interface WhatsappTemplate_whatsappTemplates_edges_node_metadata {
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

export interface WhatsappTemplate_whatsappTemplates_edges_node {
  __typename: "WhatsappTemplateType";
  /**
   * The ID of the object.
   */
  id: string;
  templateContent: string | null;
  templateType: string;
  isEnabled: boolean;
  name: string | null;
  createdAt: any;
  updatedAt: any;
  client: WhatsappTemplate_whatsappTemplates_edges_node_client | null;
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (WhatsappTemplate_whatsappTemplates_edges_node_privateMetadata | null)[];
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (WhatsappTemplate_whatsappTemplates_edges_node_metadata | null)[];
}

export interface WhatsappTemplate_whatsappTemplates_edges {
  __typename: "WhatsappTemplateTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: WhatsappTemplate_whatsappTemplates_edges_node;
  /**
   * A cursor for use in pagination.
   */
  cursor: string;
}

export interface WhatsappTemplate_whatsappTemplates_pageInfo {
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

export interface WhatsappTemplate_whatsappTemplates {
  __typename: "WhatsappTemplateTypeCountableConnection";
  edges: WhatsappTemplate_whatsappTemplates_edges[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: WhatsappTemplate_whatsappTemplates_pageInfo;
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
}

export interface WhatsappTemplate {
  whatsappTemplates: WhatsappTemplate_whatsappTemplates | null;
}

export interface WhatsappTemplateVariables {
  first?: number | null;
  last?: number | null;
  after?: string | null;
  before?: string | null;
  sort?: WhatsappTemplateOrder | null;
  filter?: WhatsappTemplateFilterInput | null;
}
