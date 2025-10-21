/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ProductReviewImageCreateInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: ProductReviewImageUpdate
// ====================================================

export interface ProductReviewImageUpdate_productReviewImageUpdate_productReview {
  __typename: "ProductReviewType";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface ProductReviewImageUpdate_productReviewImageUpdate_image {
  __typename: "ProductReviewImageType";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface ProductReviewImageUpdate_productReviewImageUpdate_productErrors {
  __typename: "ProductError";
  /**
   * The error message.
   */
  message: string | null;
}

export interface ProductReviewImageUpdate_productReviewImageUpdate_errors {
  __typename: "Error";
  /**
   * The error message.
   */
  message: string | null;
}

export interface ProductReviewImageUpdate_productReviewImageUpdate {
  __typename: "ProductReviewImageUpdate";
  productReview: ProductReviewImageUpdate_productReviewImageUpdate_productReview | null;
  image: ProductReviewImageUpdate_productReviewImageUpdate_image | null;
  productErrors: ProductReviewImageUpdate_productReviewImageUpdate_productErrors[];
  /**
   * List of errors that occurred executing the mutation.
   */
  errors: ProductReviewImageUpdate_productReviewImageUpdate_errors[];
}

export interface ProductReviewImageUpdate {
  /**
   * Update a product_review image. This mutation must be sent as a `multipart`
   * request. More detailed specs of the upload format can be found here:
   * https: // github.com/jaydenseric/graphql-multipart-request-spec
   */
  productReviewImageUpdate: ProductReviewImageUpdate_productReviewImageUpdate | null;
}

export interface ProductReviewImageUpdateVariables {
  id: string;
  input: ProductReviewImageCreateInput;
}
