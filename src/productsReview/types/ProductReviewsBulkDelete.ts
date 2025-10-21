/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ProductErrorCode } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: ProductReviewsBulkDelete
// ====================================================

export interface ProductReviewsBulkDelete_productReviewBulkDelete_errors {
  __typename: "ProductError";
  /**
   * The error code.
   */
  code: ProductErrorCode;
  /**
   * Name of a field that caused the error. A value of `null` indicates that the
   * error isn't associated with a particular field.
   */
  field: string | null;
  /**
   * The error message.
   */
  message: string | null;
}

export interface ProductReviewsBulkDelete_productReviewBulkDelete {
  __typename: "ProductReviewsBulkDelete";
  errors: ProductReviewsBulkDelete_productReviewBulkDelete_errors[];
}

export interface ProductReviewsBulkDelete {
  /**
   * Deletes productReviews.
   */
  productReviewBulkDelete: ProductReviewsBulkDelete_productReviewBulkDelete | null;
}

export interface ProductReviewsBulkDeleteVariables {
  ids: string[];
}
