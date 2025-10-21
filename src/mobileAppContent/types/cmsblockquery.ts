/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { CmsBlockFilterInput, CMSContentType } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: cmsblockquery
// ====================================================

export interface cmsblockquery_cmsBlocks_edges_node_cmsContent_edges_node {
  __typename: "CmsContentType";
  /**
   * The ID of the object.
   */
  id: string;
  key: string;
  value: string;
  type: CMSContentType;
  /**
   * Value converted to its proper type
   */
  typedValue: any | null;
}

export interface cmsblockquery_cmsBlocks_edges_node_cmsContent_edges {
  __typename: "CmsContentTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: cmsblockquery_cmsBlocks_edges_node_cmsContent_edges_node | null;
}

export interface cmsblockquery_cmsBlocks_edges_node_cmsContent {
  __typename: "CmsContentTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (cmsblockquery_cmsBlocks_edges_node_cmsContent_edges | null)[];
}

export interface cmsblockquery_cmsBlocks_edges_node_cmsStores_edges_node_store {
  __typename: "Client";
  clientName: string | null;
  clientCode: string | null;
}

export interface cmsblockquery_cmsBlocks_edges_node_cmsStores_edges_node {
  __typename: "CmsStoreType";
  /**
   * The ID of the object.
   */
  id: string;
  store: cmsblockquery_cmsBlocks_edges_node_cmsStores_edges_node_store;
}

export interface cmsblockquery_cmsBlocks_edges_node_cmsStores_edges {
  __typename: "CmsStoreTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: cmsblockquery_cmsBlocks_edges_node_cmsStores_edges_node | null;
}

export interface cmsblockquery_cmsBlocks_edges_node_cmsStores {
  __typename: "CmsStoreTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (cmsblockquery_cmsBlocks_edges_node_cmsStores_edges | null)[];
}

export interface cmsblockquery_cmsBlocks_edges_node {
  __typename: "CmsBlockType";
  /**
   * The ID of the object.
   */
  id: string;
  group: string;
  name: string | null;
  description: string | null;
  isActive: boolean;
  cmsContent: cmsblockquery_cmsBlocks_edges_node_cmsContent;
  cmsStores: cmsblockquery_cmsBlocks_edges_node_cmsStores;
}

export interface cmsblockquery_cmsBlocks_edges {
  __typename: "CmsBlockTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: cmsblockquery_cmsBlocks_edges_node | null;
}

export interface cmsblockquery_cmsBlocks {
  __typename: "CmsBlockTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (cmsblockquery_cmsBlocks_edges | null)[];
}

export interface cmsblockquery {
  cmsBlocks: cmsblockquery_cmsBlocks | null;
}

export interface cmsblockqueryVariables {
  last?: number | null;
  filter?: CmsBlockFilterInput | null;
}
