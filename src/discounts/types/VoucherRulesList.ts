/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: VoucherRulesList
// ====================================================

export interface VoucherRulesList_voucherRule_edges_node_links_edges_node {

  __typename: "VoucherRuleLinkType";
  /**
   * The ID of the object.
   */
  id: string;
  code: string;
  isEnabled: boolean;
}

export interface VoucherRulesList_voucherRule_edges_node_links_edges {
  __typename: "VoucherRuleLinkTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: VoucherRulesList_voucherRule_edges_node_links_edges_node | null;
}

export interface VoucherRulesList_voucherRule_edges_node_links {
  // map(arg0: (link: any) => JSX.Element): import("react").ReactNode;
  __typename: "VoucherRuleLinkTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (VoucherRulesList_voucherRule_edges_node_links_edges | null)[];
}

export interface VoucherRulesList_voucherRule_edges_node {
  __typename: "VoucherRuleType";
  created: any;
  name: string;
  isEnabled: boolean;
  /**
   * The ID of the object.
   */
  id: string;
  isDefault: boolean;
  action: any;
  condition: any;
  maxUsage: number | null;
  usePerCustomer: number | null;
  startDate: any;
  endDate: any | null;
  links: VoucherRulesList_voucherRule_edges_node_links;
}

export interface VoucherRulesList_voucherRule_edges {
  __typename: "VoucherRuleTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: VoucherRulesList_voucherRule_edges_node | null;
}

export interface VoucherRulesList_voucherRule_pageInfo {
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

export interface VoucherRulesList_voucherRule {
  __typename: "VoucherRuleTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (VoucherRulesList_voucherRule_edges | null)[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: VoucherRulesList_voucherRule_pageInfo;
}

export interface VoucherRulesList {
  VoucherRulesList: any;
  voucherRule: VoucherRulesList_voucherRule | null;
}

export interface VoucherRulesListVariables {
  first?: number | null;
  before?: string | null;
  after?: string | null;
  last?: number | null;
}
