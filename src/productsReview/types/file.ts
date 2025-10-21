/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { CreateReviewCSVErrorCode } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: file
// ====================================================

export interface file_createReviewCsv_reviews_images_edges_node {
  __typename: "ProductReviewImageType";
  /**
   * The URL of the image.
   */
  url: string;
}

export interface file_createReviewCsv_reviews_images_edges {
  __typename: "ProductReviewImageTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: file_createReviewCsv_reviews_images_edges_node | null;
}

export interface file_createReviewCsv_reviews_images {
  __typename: "ProductReviewImageTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (file_createReviewCsv_reviews_images_edges | null)[];
}

export interface file_createReviewCsv_reviews {
  __typename: "ProductReviewType";
  /**
   * The ID of the object.
   */
  id: string;
  isPublished: boolean;
  images: file_createReviewCsv_reviews_images;
}

export interface file_createReviewCsv_createReviewError {
  __typename: "CreateReviewCSVError";
  /**
   * The error message.
   */
  message: string | null;
  /**
   * Name of a field that caused the error. A value of `null` indicates that the
   * error isn't associated with a particular field.
   */
  field: string | null;
  /**
   * The error code.
   */
  code: CreateReviewCSVErrorCode;
}

export interface file_createReviewCsv {
  __typename: "CreateReviewCSV";
  /**
   * List of reviews created.
   */
  reviews: (file_createReviewCsv_reviews | null)[] | null;
  createReviewError: file_createReviewCsv_createReviewError[];
}

export interface file {
  /**
   * Upload Review CSV.
   */
  createReviewCsv: file_createReviewCsv | null;
}

export interface fileVariables {
  csv_file: any;
}
