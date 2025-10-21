/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: ProductReviewUpdateReply
// ====================================================

export interface ProductReviewUpdateReply_productReviewUpdateReply_productReview {
  __typename: "ProductReviewType";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface ProductReviewUpdateReply_productReviewUpdateReply_errors {
  __typename: "Error";
  /**
   * The error message.
   */
  message: string | null;
}

export interface ProductReviewUpdateReply_productReviewUpdateReply {
  __typename: "UpdateReplyOnProductReview";
  /**
   * A product review instance.
   */
  productReview: ProductReviewUpdateReply_productReviewUpdateReply_productReview | null;
  /**
   * List of errors that occurred executing the mutation.
   */
  errors: ProductReviewUpdateReply_productReviewUpdateReply_errors[];
}

export interface ProductReviewUpdateReply {
  /**
   * Create or update reply on Product Review
   */
  productReviewUpdateReply: ProductReviewUpdateReply_productReviewUpdateReply | null;
}

export interface ProductReviewUpdateReplyVariables {
  id: string;
  reply: string;
}
