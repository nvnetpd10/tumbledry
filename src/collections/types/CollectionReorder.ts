/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { MoveProductInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: CollectionReorder
// ====================================================

export interface CollectionReorder_collectionReorderProducts_collection_metadata {
  __typename: "MetadataItem";
  /**
   * Key of a metadata item.
   */
  key: string;
  /**
   * Value of a metadata item.
   */
  value: string;
}

export interface CollectionReorder_collectionReorderProducts_collection_privateMetadata {
  __typename: "MetadataItem";
  /**
   * Key of a metadata item.
   */
  key: string;
  /**
   * Value of a metadata item.
   */
  value: string;
}

export interface CollectionReorder_collectionReorderProducts_collection_backgroundImage {
  __typename: "Image";
  /**
   * Alt text for an image.
   */
  alt: string | null;
  /**
   * The URL of the image.
   */
  url: string;
}

export interface CollectionReorder_collectionReorderProducts_collection_products_edges_node_productType {
  __typename: "ProductType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface CollectionReorder_collectionReorderProducts_collection_products_edges_node_thumbnail {
  __typename: "Image";
  /**
   * The URL of the image.
   */
  url: string;
}

export interface CollectionReorder_collectionReorderProducts_collection_products_edges_node {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * Whether the product is published.
   */
  isPublished: boolean;
  name: string;
  productType: CollectionReorder_collectionReorderProducts_collection_products_edges_node_productType;
  /**
   * The main thumbnail for a product.
   */
  thumbnail: CollectionReorder_collectionReorderProducts_collection_products_edges_node_thumbnail | null;
}

export interface CollectionReorder_collectionReorderProducts_collection_products_edges {
  __typename: "ProductCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: CollectionReorder_collectionReorderProducts_collection_products_edges_node;
}

export interface CollectionReorder_collectionReorderProducts_collection_products {
  __typename: "ProductCountableConnection";
  edges: CollectionReorder_collectionReorderProducts_collection_products_edges[];
}

export interface CollectionReorder_collectionReorderProducts_collection {
  __typename: "Collection";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * Whether the collection is published.
   */
  isPublished: boolean;
  name: string;
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (CollectionReorder_collectionReorderProducts_collection_metadata | null)[];
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (CollectionReorder_collectionReorderProducts_collection_privateMetadata | null)[];
  backgroundImage: CollectionReorder_collectionReorderProducts_collection_backgroundImage | null;
  slug: string;
  descriptionJson: any;
  publicationDate: any | null;
  seoDescription: string | null;
  seoTitle: string | null;
  /**
   * List of products in this collection.
   */
  products: CollectionReorder_collectionReorderProducts_collection_products | null;
}

export interface CollectionReorder_collectionReorderProducts {
  __typename: "CollectionReorderProducts";
  /**
   * Collection from which products are reordered.
   */
  collection: CollectionReorder_collectionReorderProducts_collection | null;
}

export interface CollectionReorder {
  /**
   * Reorder the products of a collection.
   */
  collectionReorderProducts: CollectionReorder_collectionReorderProducts | null;
}

export interface CollectionReorderVariables {
  collectionId: string;
  move: MoveProductInput;
}
