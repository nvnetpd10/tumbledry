/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: ReviewDetails
// ====================================================

export interface ReviewDetails_productReview_user {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
}

export interface ReviewDetails_productReview_product_thumbnail {
  __typename: "Image";
  /**
   * The URL of the image.
   */
  url: string;
}

export interface ReviewDetails_productReview_product {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  /**
   * The main thumbnail for a product.
   */
  thumbnail: ReviewDetails_productReview_product_thumbnail | null;
}

export interface ReviewDetails_productReview_images_edges_node {
  __typename: "ProductReviewImageType";
  /**
   * The ID of the object.
   */
  id: string;
  image: string;
  /**
   * The URL of the image.
   */
  url: string;
}

export interface ReviewDetails_productReview_images_edges {
  __typename: "ProductReviewImageTypeEdge";
  /**
   * The item at the end of the edge
   */
  node: ReviewDetails_productReview_images_edges_node | null;
}

export interface ReviewDetails_productReview_images {
  __typename: "ProductReviewImageTypeConnection";
  /**
   * Contains the nodes in this connection.
   */
  edges: (ReviewDetails_productReview_images_edges | null)[];
}

export interface ReviewDetails_productReview {
  __typename: "ProductReviewType";
  /**
   * The ID of the object.
   */
  id: string;
  rating: number;
  created: any;
  review: string;
  title: string | null;
  userName: string | null;
  verified: boolean;
  adminReply: string;
  isPublished: boolean;
  phone: string | null;
  publishedDate: any | null;
  userEmail: string | null;
  user: ReviewDetails_productReview_user | null;
  helpfulRatings: number;
  product: ReviewDetails_productReview_product;
  images: ReviewDetails_productReview_images;
}

export interface ReviewDetails {
  /**
   * Look up a product review by ID.
   */
  productReview: ReviewDetails_productReview | null;
}

export interface ReviewDetailsVariables {
  id?: string | null;
}
