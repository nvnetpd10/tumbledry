/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ProductReviewInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: CreateProductReview
// ====================================================

export interface CreateProductReview_productReviewCreate_productReview {
  __typename: "ProductReviewType";
  /**
   * The ID of the object.
   */
  id: string;
  userName: string | null;
}

export interface CreateProductReview_productReviewCreate_errors {
  __typename: "ProductReviewError";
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

export interface CreateProductReview_productReviewCreate {
  __typename: "CreateProductReview";
  /**
   * A product review instance.
   */
  productReview: CreateProductReview_productReviewCreate_productReview | null;
  errors: CreateProductReview_productReviewCreate_errors[];
}

export interface CreateProductReview {
  /**
   * Create a new product review.
   */
  productReviewCreate: CreateProductReview_productReviewCreate | null;
}

export interface CreateProductReviewVariables {
  input: ProductReviewInput;
}
