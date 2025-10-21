/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ProductErrorCode } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: UpdateShopifyProductPriceCsv
// ====================================================

export interface UpdateShopifyProductPriceCsv_updateShopifyProductPriceCsv_productErrors {
  __typename: "ProductError";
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
  code: ProductErrorCode;
  /**
   * List of attributes IDs which causes the error.
   */
  attributes: string[] | null;
}

export interface UpdateShopifyProductPriceCsv_updateShopifyProductPriceCsv {
  __typename: "UpdateShopifyProductPriceCSV";
  productErrors: UpdateShopifyProductPriceCsv_updateShopifyProductPriceCsv_productErrors[];
}

export interface UpdateShopifyProductPriceCsv {
  /**
   * Update Product Pricing on Shopify.
   */
  updateShopifyProductPriceCsv: UpdateShopifyProductPriceCsv_updateShopifyProductPriceCsv | null;
}

export interface UpdateShopifyProductPriceCsvVariables {
  csv: any;
}
