/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ProductReviewFilterInput, ProductReviewOrder } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: ProductReviewsAll
// ====================================================

export interface ProductReviewsAll_productReviewsAll_edges_node_user {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface ProductReviewsAll_productReviewsAll_edges_node_product_thumbnail {
  __typename: "Image";
  /**
   * The URL of the image.
   */
  url: string;
}

export interface ProductReviewsAll_productReviewsAll_edges_node_product {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  /**
   * The main thumbnail for a product.
   */
  thumbnail: ProductReviewsAll_productReviewsAll_edges_node_product_thumbnail | null;
}

export interface ProductReviewsAll_productReviewsAll_edges_node {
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
  userEmail: string | null;
  user: ProductReviewsAll_productReviewsAll_edges_node_user | null;
  product: ProductReviewsAll_productReviewsAll_edges_node_product;
}

export interface ProductReviewsAll_productReviewsAll_edges {
  __typename: "ProductReviewTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: ProductReviewsAll_productReviewsAll_edges_node;
}

export interface ProductReviewsAll_productReviewsAll_pageInfo {
  __typename: "PageInfo";
  /**
   * When paginating forwards, are there more items?
   */
  hasNextPage: boolean;
  /**
   * When paginating backwards, are there more items?
   */
  hasPreviousPage: boolean;
  /**
   * When paginating backwards, the cursor to continue.
   */
  startCursor: string | null;
  /**
   * When paginating forwards, the cursor to continue.
   */
  endCursor: string | null;
}

export interface ProductReviewsAll_productReviewsAll {
  __typename: "ProductReviewTypeCountableConnection";
  edges: ProductReviewsAll_productReviewsAll_edges[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: ProductReviewsAll_productReviewsAll_pageInfo;
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
}

export interface ProductReviewsAll {
  productReviewsAll: ProductReviewsAll_productReviewsAll | null;
}

export interface ProductReviewsAllVariables {
  first?: number | null;
  after?: string | null;
  before?: string | null;
  last?: number | null;
  filter?: ProductReviewFilterInput | null;
  sort?: ProductReviewOrder | null;
}
