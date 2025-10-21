/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ProductReviewErrorCode } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: DeleteProductReviewByProduct
// ====================================================

export interface DeleteProductReviewByProduct_deleteProductReviewByProductId_productReview_user {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface DeleteProductReviewByProduct_deleteProductReviewByProductId_productReview_product {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface DeleteProductReviewByProduct_deleteProductReviewByProductId_productReview {
  __typename: "ProductReviewType";
  /**
   * The ID of the object.
   */
  id: string;
  user: DeleteProductReviewByProduct_deleteProductReviewByProductId_productReview_user | null;
  product: DeleteProductReviewByProduct_deleteProductReviewByProductId_productReview_product;
  review: string;
}

export interface DeleteProductReviewByProduct_deleteProductReviewByProductId_productReviewErrors {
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
  /**
   * The error code.
   */
  code: ProductReviewErrorCode;
}

export interface DeleteProductReviewByProduct_deleteProductReviewByProductId {
  __typename: "DeleteProductReviewByProduct";
  /**
   * A product review instance.
   */
  productReview: DeleteProductReviewByProduct_deleteProductReviewByProductId_productReview | null;
  productReviewErrors: DeleteProductReviewByProduct_deleteProductReviewByProductId_productReviewErrors[];
}

export interface DeleteProductReviewByProduct {
  /**
   * Delete product review by product
   */
  deleteProductReviewByProductId: DeleteProductReviewByProduct_deleteProductReviewByProductId | null;
}

export interface DeleteProductReviewByProductVariables {
  productId: string;
}
