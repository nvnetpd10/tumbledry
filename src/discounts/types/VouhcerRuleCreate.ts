/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { VoucherRuleInput, VoucherRuleErrorCodeEnum } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: VouhcerRuleCreate
// ====================================================

export interface VouhcerRuleCreate_voucherRuleCreate_voucherRule {
  __typename: "VoucherRuleType";
  created: any;
  description: string | null;
  /**
   * The ID of the object.
   */
  id: string;
  isEnabled: boolean;
  isDefault: boolean;
}

export interface VouhcerRuleCreate_voucherRuleCreate_voucherErrors {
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

export interface VouhcerRuleCreate_voucherRuleCreate {
  __typename: "CreateVoucherRule";
  /**
   * A voucher rule instance.
   */
  voucherRule: VouhcerRuleCreate_voucherRuleCreate_voucherRule | null;
  voucherErrors: VouhcerRuleCreate_voucherRuleCreate_voucherErrors[];
}

export interface VouhcerRuleCreate {
  /**
   * Create a new voucher rule.
   */
  voucherRuleCreate: VouhcerRuleCreate_voucherRuleCreate | null;
}

export interface VouhcerRuleCreateVariables {
  input: VoucherRuleInput;
}
