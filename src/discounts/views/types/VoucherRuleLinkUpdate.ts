/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { VoucherRuleLinkInput, VoucherRuleErrorCodeEnum } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: VoucherRuleLinkUpdate
// ====================================================

export interface VoucherRuleLinkUpdate_voucherRuleLinkUpdate_voucherRuleLink_rule {
  __typename: "VoucherRuleType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  isDefault: boolean;
}

export interface VoucherRuleLinkUpdate_voucherRuleLinkUpdate_voucherRuleLink {
  __typename: "VoucherRuleLinkType";
  /**
   * The ID of the object.
   */
  id: string;
  isEnabled: boolean;
  code: string;
  rule: VoucherRuleLinkUpdate_voucherRuleLinkUpdate_voucherRuleLink_rule;
}

export interface VoucherRuleLinkUpdate_voucherRuleLinkUpdate_voucherErrors {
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

export interface VoucherRuleLinkUpdate_voucherRuleLinkUpdate {
  __typename: "UpdateVoucherRuleLink";
  /**
   * A voucher rule link instance.
   */
  voucherRuleLink: VoucherRuleLinkUpdate_voucherRuleLinkUpdate_voucherRuleLink | null;
  voucherErrors: VoucherRuleLinkUpdate_voucherRuleLinkUpdate_voucherErrors[];
}

export interface VoucherRuleLinkUpdate {
  /**
   * Update a voucher rule link.
   */
  voucherRuleLinkUpdate: VoucherRuleLinkUpdate_voucherRuleLinkUpdate | null;
}

export interface VoucherRuleLinkUpdateVariables {
  id: string;
  input: VoucherRuleLinkInput;
}
