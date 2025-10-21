/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: VoucherRule
// ====================================================

export interface VoucherRule_voucherRule_edges_node_links_edges_node {
  __typename: "VoucherRuleLinkType";
  /**
   * The ID of the object.
   */
  id: string;
  code: string;
}

export interface VoucherRule_voucherRule_edges_node_links_edges {
  __typename: "VoucherRuleLinkTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: VoucherRule_voucherRule_edges_node_links_edges_node | null;
}

export interface VoucherRule_voucherRule_edges_node_links {
  __typename: "VoucherRuleLinkTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (VoucherRule_voucherRule_edges_node_links_edges | null)[];
}

export interface VoucherRule_voucherRule_edges_node {
  __typename: "VoucherRuleType";
  name: string;
  description: string | null;
  isEnabled: boolean;
  /**
   * The ID of the object.
   */
  id: string;
  created: any;
  action: any;
  condition: any;
  maxUsage: number | null;
  usePerCustomer: number | null;
  isDefault: boolean;
  startDate: any;
  endDate: any | null;
  links: VoucherRule_voucherRule_edges_node_links;
}

export interface VoucherRule_voucherRule_edges {
  __typename: "VoucherRuleTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: VoucherRule_voucherRule_edges_node | null;
}

export interface VoucherRule_voucherRule {
  __typename: "VoucherRuleTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (VoucherRule_voucherRule_edges | null)[];
}

export interface VoucherRule {
  voucherRule: VoucherRule_voucherRule | null;
}

export interface VoucherRuleVariables {
  id: string;
}
