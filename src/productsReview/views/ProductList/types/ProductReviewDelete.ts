/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: ProductReviewDelete
// ====================================================

export interface ProductReviewDelete_productReviewDelete_errors {
  __typename: "Error";
  /**
   * The error message.
   */
  message: string | null;
}

export interface ProductReviewDelete_productReviewDelete {
  __typename: "DeleteProductReview";
  /**
   * List of errors that occurred executing the mutation.
   */
  errors: ProductReviewDelete_productReviewDelete_errors[];
}

export interface ProductReviewDelete {
  /**
   * Edit existing product review.
   */
  productReviewDelete: ProductReviewDelete_productReviewDelete | null;
}

export interface ProductReviewDeleteVariables {
  id: string;
}
