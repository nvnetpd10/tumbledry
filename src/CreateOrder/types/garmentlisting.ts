/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { GarmentOrder, GarmentFilterInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: garmentlisting
// ====================================================

export interface garmentlisting_garments_edges_node_category {
  __typename: "GarmentCategoryType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface garmentlisting_garments_edges_node_product_variants_price {
  __typename: "Money";
  /**
   * Currency code.
   */
  currency: string;
  /**
   * Amount of money.
   */
  amount: number;
  /**
   * Money formatted according to the current locale.
   */
  localized: string;
}

export interface garmentlisting_garments_edges_node_product_variants {
  __typename: "ProductVariant";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  /**
   * Base price of a product variant. This field is restricted for admins. Use the
   * pricing field to get the public price for customers.
   */
  price: garmentlisting_garments_edges_node_product_variants_price | null;
}

export interface garmentlisting_garments_edges_node_product {
  __typename: "Product";
  /**
   * List of variants for the product.
   */
  variants: (garmentlisting_garments_edges_node_product_variants | null)[] | null;
}

export interface garmentlisting_garments_edges_node_icon {
  __typename: "Image";
  /**
   * The URL of the image.
   */
  url: string;
  /**
   * Alt text for an image.
   */
  alt: string | null;
}

export interface garmentlisting_garments_edges_node {
  price: number;
  __typename: "GarmentType";
  category: garmentlisting_garments_edges_node_category;
  product: garmentlisting_garments_edges_node_product | null;
  name: string;
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * The main thumbnail Garment.
   */
  icon: garmentlisting_garments_edges_node_icon | null;
}

export interface garmentlisting_garments_edges {
  __typename: "GarmentTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: garmentlisting_garments_edges_node;
}

export interface garmentlisting_garments_pageInfo {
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

export interface garmentlisting_garments {
  __typename: "GarmentTypeCountableConnection";
  edges: garmentlisting_garments_edges[];
  /**
   * Pagination data for this connection.
   */
  pageInfo: garmentlisting_garments_pageInfo;
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
}

export interface garmentlisting {
  garments: garmentlisting_garments | null;
}

export interface garmentlistingVariables {
  first?: number | null;
  last?: number | null;
  sortBy?: GarmentOrder | null;
  filter?: GarmentFilterInput | null;
  after?: string | null;
  before?: string | null;
}
