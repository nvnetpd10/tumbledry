/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: GenerateSKU
// ====================================================

export interface GenerateSKU_getVariantSku {
  __typename: "GetVariantSKUType";
  /**
   * New generated SKU with city prefix
   */
  skuId: string | null;
}

export interface GenerateSKU {
  /**
   * Look up a product review by ID.
   */
  getVariantSku: GenerateSKU_getVariantSku | null;
}

export interface GenerateSKUVariables {
  skuPrefix?: string | null;
}
