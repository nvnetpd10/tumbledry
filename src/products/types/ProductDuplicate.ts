/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ProductErrorCode } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: ProductDuplicate
// ====================================================

export interface ProductDuplicate_productDuplicate_product {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface ProductDuplicate_productDuplicate_productErrors {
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

export interface ProductDuplicate_productDuplicate {
  __typename: "ProductDuplicate";
  /**
   * The newly created product.
   */
  product: ProductDuplicate_productDuplicate_product | null;
  productErrors: ProductDuplicate_productDuplicate_productErrors[];
}

export interface ProductDuplicate {
  /**
   * Duplicates a product.
   */
  productDuplicate: ProductDuplicate_productDuplicate | null;
}

export interface ProductDuplicateVariables {
  productId: string;
}
