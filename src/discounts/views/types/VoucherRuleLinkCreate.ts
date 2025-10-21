/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { VoucherRuleLinkInput, VoucherRuleErrorCodeEnum } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: VoucherRuleLinkCreate
// ====================================================

export interface VoucherRuleLinkCreate_voucherRuleLinkCreate_voucherRuleLink_rule {
  __typename: "VoucherRuleType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface VoucherRuleLinkCreate_voucherRuleLinkCreate_voucherRuleLink {
  __typename: "VoucherRuleLinkType";
  /**
   * The ID of the object.
   */
  id: string;
  code: string;
  rule: VoucherRuleLinkCreate_voucherRuleLinkCreate_voucherRuleLink_rule;
}

export interface VoucherRuleLinkCreate_voucherRuleLinkCreate_voucherErrors {
  __typename: "VoucherError";
  /**
   * Name of a field that caused the error. A value of `null` indicates that the
   * error isn't associated with a particular field.
   */
  field: string | null;
  /**
   * The error message.
   */
  message: string | null;
  /**
   * The error code.
   */
  code: VoucherRuleErrorCodeEnum | null;
}

export interface VoucherRuleLinkCreate_voucherRuleLinkCreate {
  __typename: "CreateVoucherRuleLink";
  /**
   * A voucher rule link instance.
   */
  voucherRuleLink: VoucherRuleLinkCreate_voucherRuleLinkCreate_voucherRuleLink | null;
  voucherErrors: VoucherRuleLinkCreate_voucherRuleLinkCreate_voucherErrors[];
}

export interface VoucherRuleLinkCreate {
  /**
   * Create a new voucher rule link to add promo code.
   */
  voucherRuleLinkCreate: VoucherRuleLinkCreate_voucherRuleLinkCreate | null;
}

export interface VoucherRuleLinkCreateVariables {
  input: VoucherRuleLinkInput;
}
