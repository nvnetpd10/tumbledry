/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { VoucherRuleInput, VoucherRuleErrorCodeEnum } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: VoucherRuleUpdate
// ====================================================

export interface VoucherRuleUpdate_voucherRuleUpdate_voucherRule_links_edges_node {
  __typename: "VoucherRuleLinkType";
  /**
   * The ID of the object.
   */
  id: string;
  code: string;
}

export interface VoucherRuleUpdate_voucherRuleUpdate_voucherRule_links_edges {
  __typename: "VoucherRuleLinkTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: VoucherRuleUpdate_voucherRuleUpdate_voucherRule_links_edges_node | null;
}

export interface VoucherRuleUpdate_voucherRuleUpdate_voucherRule_links {
  __typename: "VoucherRuleLinkTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (VoucherRuleUpdate_voucherRuleUpdate_voucherRule_links_edges | null)[];
}

export interface VoucherRuleUpdate_voucherRuleUpdate_voucherRule {
  __typename: "VoucherRuleType";
  created: any;
  description: string | null;
  /**
   * The ID of the object.
   */
  id: string;
  isEnabled: boolean;
  isDefault: boolean;
  links: VoucherRuleUpdate_voucherRuleUpdate_voucherRule_links;
}

export interface VoucherRuleUpdate_voucherRuleUpdate_voucherErrors {
  __typename: "VoucherError";
  /**
   * The error code.
   */
  code: VoucherRuleErrorCodeEnum | null;
  /**
   * The error message.
   */
  message: string | null;
}

export interface VoucherRuleUpdate_voucherRuleUpdate {
  __typename: "UpdateVoucherRule";
  /**
   * A voucher rule instance.
   */
  voucherRule: VoucherRuleUpdate_voucherRuleUpdate_voucherRule | null;
  voucherErrors: VoucherRuleUpdate_voucherRuleUpdate_voucherErrors[];
}

export interface VoucherRuleUpdate {
  /**
   * Update a voucher rule.
   */
  voucherRuleUpdate: VoucherRuleUpdate_voucherRuleUpdate | null;
}

export interface VoucherRuleUpdateVariables {
  id: string;
  input: VoucherRuleInput;
}
