/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ProductErrorCode } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: UpdateShopifyProductTagsCsv
// ====================================================

export interface UpdateShopifyProductTagsCsv_updateShopifyProductTagsCsv_productErrors {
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

export interface UpdateShopifyProductTagsCsv_updateShopifyProductTagsCsv {
  __typename: "UpdateShopifyProductTagsCSV";
  productErrors: UpdateShopifyProductTagsCsv_updateShopifyProductTagsCsv_productErrors[];
}

export interface UpdateShopifyProductTagsCsv {
  /**
   * Update Product Tags on Shopify.
   */
  updateShopifyProductTagsCsv: UpdateShopifyProductTagsCsv_updateShopifyProductTagsCsv | null;
}

export interface UpdateShopifyProductTagsCsvVariables {
  csv: any;
}
