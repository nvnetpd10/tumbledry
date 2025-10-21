/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ProductFilterInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: ProductListSku
// ====================================================

export interface ProductListSku_products_edges_node_variants {
  __typename: "ProductVariant";
  sku: string;
}

export interface ProductListSku_products_edges_node {
  __typename: "Product";
  name: string;
  /**
   * List of variants for the product.
   */
  variants: (ProductListSku_products_edges_node_variants | null)[] | null;
}

export interface ProductListSku_products_edges {
  __typename: "ProductCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: ProductListSku_products_edges_node;
}

export interface ProductListSku_products {
  __typename: "ProductCountableConnection";
  edges: ProductListSku_products_edges[];
}

export interface ProductListSku {
  /**
   * List of the shop's products.
   */
  products: ProductListSku_products | null;
}

export interface ProductListSkuVariables {
  filter?: ProductFilterInput | null;
}
