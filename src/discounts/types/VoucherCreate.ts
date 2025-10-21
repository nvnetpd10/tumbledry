/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import {  DiscountErrorCode, DiscountValueTypeEnum, VoucherRuleInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: VoucherCreate
// ====================================================

export interface VoucherCreate_voucherCreate_errors {
  __typename: "DiscountError";
  code: DiscountErrorCode;
  field: string | null;
}

export interface VoucherRuleCreate_errors {
  __typename: "DiscountError";
  code: DiscountErrorCode;
  field: string
}

export interface VoucherRuleCreate_rule {
  __typename: "VoucherRuleType";
  created: string;
  description: string;
  id: string;
  isDefault: boolean;
  isEnabled: boolean;
  links: VoucherRuleCreate_rule_links;
}

export interface VoucherRuleCreate_rule_links {
  __typname: "VoucherRuleLinkTypeConnection";
  edges: VoucherRuleCreate_rule_links_edges[];
}

export interface VoucherRuleCreate_rule_links_edges {
  __typename: "VoucherRuleLinkTypeEdge",
  node: VoucherRuleCreate_rule_links_edges_node;
}

export interface VoucherRuleCreate_rule_links_edges_node {
  id: string;
  code: string;
}

export interface VoucherCreate_voucherCreate_voucher_countries {
  __typename: "CountryDisplay";
  code: string;
  country: string;
}

export interface VoucherCreate_voucherCreate_voucher_minSpent {
  __typename: "Money";
  currency: string;
  amount: number;
}

export interface VoucherCreate_voucherCreate_voucher {
  __typename: "Voucher";
  id: string;
  code: string;
  startDate: any;
  endDate: any | null;
  usageLimit: number | null;
  discountValueType: DiscountValueTypeEnum;
  discountValue: number;
  countries: (VoucherCreate_voucherCreate_voucher_countries | null)[] | null;
  minSpent: VoucherCreate_voucherCreate_voucher_minSpent | null;
  minCheckoutItemsQuantity: number | null;
}

export interface VoucherCreate_voucherCreate {
  __typename: "VoucherCreate";
  errors: VoucherCreate_voucherCreate_errors[];
  voucher: VoucherCreate_voucherCreate_voucher | null;
}

export interface VoucherRuleCreate_voucherRuleCCreate {
  __typename: "CreateVoucherRule";
  voucherErrors: VoucherRuleCreate_errors[];
  voucherRule:  VoucherRuleCreate_rule | null;
}

export interface VoucherRuleUpdate_vru {
  voucherErrors: VoucherRuleCreate_errors[];
  voucherRule: VoucherRuleCreate_rule | null;
}

export interface VoucherCreate {
  voucherCreate: VoucherCreate_voucherCreate | null;
}

export interface VoucherRuleCreate {
  voucherRuleCreate: VoucherRuleCreate_voucherRuleCCreate | null;
}

export interface VoucherRuleUpdate {
  voucherRuleUpdate: VoucherRuleUpdate_vru | null;
}

export interface VoucherRuleCreateVariables {
  input: VoucherRuleInput;
}

export interface VoucherRuleUpdateVariables {
  id: string;
  input: VoucherRuleInput;
}
// export interface VoucherCreateVariables {
//   input: VoucherInput;
// }
