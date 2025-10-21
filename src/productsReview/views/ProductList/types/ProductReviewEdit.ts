/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ProductReviewInput } from "./../../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: ProductReviewEdit
// ====================================================

export interface ProductReviewEdit_productReviewEdit_productReview {
  __typename: "ProductReviewType";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface ProductReviewEdit_productReviewEdit_errors {
  __typename: "Error";
  /**
   * The error message.
   */
  message: string | null;
}

export interface ProductReviewEdit_productReviewEdit {
  __typename: "EditProductReview";
  /**
   * A product review instance.
   */
  productReview: ProductReviewEdit_productReviewEdit_productReview | null;
  /**
   * List of errors that occurred executing the mutation.
   */
  errors: ProductReviewEdit_productReviewEdit_errors[];
}

export interface ProductReviewEdit {
  /**
   * Edit existing product review.
   */
  productReviewEdit: ProductReviewEdit_productReviewEdit | null;
}

export interface ProductReviewEditVariables {
  id: string;
  input?: ProductReviewInput | null;
}
