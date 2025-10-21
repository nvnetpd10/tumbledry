/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: ProductReviewImageDelete
// ====================================================

export interface ProductReviewImageDelete_productReviewImageDelete_productReview {
  __typename: "ProductReviewType";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface ProductReviewImageDelete_productReviewImageDelete_image {
  __typename: "ProductReviewImageType";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface ProductReviewImageDelete_productReviewImageDelete_productErrors {
  __typename: "ProductError";
  /**
   * The error message.
   */
  message: string | null;
}

export interface ProductReviewImageDelete_productReviewImageDelete_errors {
  __typename: "Error";
  /**
   * The error message.
   */
  message: string | null;
}

export interface ProductReviewImageDelete_productReviewImageDelete {
  __typename: "ProductReviewImageDelete";
  /**
   * Delete Images from product_review.
   */
  productReview: ProductReviewImageDelete_productReviewImageDelete_productReview | null;
  image: ProductReviewImageDelete_productReviewImageDelete_image | null;
  productErrors: ProductReviewImageDelete_productReviewImageDelete_productErrors[];
  /**
   * List of errors that occurred executing the mutation.
   */
  errors: ProductReviewImageDelete_productReviewImageDelete_errors[];
}

export interface ProductReviewImageDelete {
  /**
   * Deletes a product_review image.
   */
  productReviewImageDelete: ProductReviewImageDelete_productReviewImageDelete | null;
}

export interface ProductReviewImageDeleteVariables {
  id: string;
}
