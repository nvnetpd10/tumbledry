/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { OrderDirection, ServiceOrderField, ServiceTypeFilterEnum } from "@saleor/types/globalTypes";

// ====================================================
// GraphQL query operation: orderServices
// ====================================================

export interface orderServices_serviceUnits_edges_node_unit {
  __typename: "SupportedUnitsType";
  name: string;
  /**
   * The ID of the object.
   */
  id: string;
}

export interface orderServices_serviceUnits_edges_node_children_edges_node_unit {
  __typename: "SupportedUnitsType";
  name: string;
}

export interface orderServices_serviceUnits_edges_node_children_edges_node {
  __typename: "ServiceUnitsType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  unit: orderServices_serviceUnits_edges_node_children_edges_node_unit;
  category: orderServices_serviceUnits_edges_node_category;
}

export interface orderServices_serviceUnits_edges_node_children_edges {
  __typename: "ServiceUnitsTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: orderServices_serviceUnits_edges_node_children_edges_node;
}

export interface orderServices_serviceUnits_edges_node_children {
  __typename: "ServiceUnitsTypeCountableConnection";
  edges: orderServices_serviceUnits_edges_node_children_edges[];
}

export interface orderServices_serviceUnits_edges_node_category_products_edges_node_variants {
  __typename: "ProductVariant";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  sku: string;
}

export interface orderServices_serviceUnits_edges_node_category_products_edges_node {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  slug: string;
  /**
   * List of variants for the product.
   */
  variants: (orderServices_serviceUnits_edges_node_category_products_edges_node_variants | null)[] | null;
}

export interface orderServices_serviceUnits_edges_node_category_products_edges {
  __typename: "ProductCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: orderServices_serviceUnits_edges_node_category_products_edges_node;
}

export interface orderServices_serviceUnits_edges_node_category_products {
  __typename: "ProductCountableConnection";
  edges: orderServices_serviceUnits_edges_node_category_products_edges[];
}

export interface orderServices_serviceUnits_edges_node_category {
  __typename: "Category";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  slug: string;
  /**
   * List of products in the category.
   */
  products: orderServices_serviceUnits_edges_node_category_products | null;
}

export interface orderServices_serviceUnits_edges_node {
  __typename: "ServiceUnitsType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string | null;
  unit: orderServices_serviceUnits_edges_node_unit;
  children: orderServices_serviceUnits_edges_node_children;
  category: orderServices_serviceUnits_edges_node_category;
}

export interface orderServices_serviceUnits_edges {
  __typename: "ServiceUnitsTypeCountableEdge";
  /**
   * The item at the end of the edge.
   */
  node: orderServices_serviceUnits_edges_node;
}

export interface orderServices_serviceUnits {
  __typename: "ServiceUnitsTypeCountableConnection";
  edges: orderServices_serviceUnits_edges[];
}

export interface orderServices {
  serviceUnits: orderServices_serviceUnits | null;
}

export interface ServiceUnitsFilterInput{
  id?: string,
  tat?:string,
  serviceType?:[ServiceTypeFilterEnum]
}

export interface ServiceUnitsSortBy{
  direction?:OrderDirection,
  field?:ServiceOrderField
}

export interface orderServicesVariables {
  first?: number | null;
  serviceType?: ServiceTypeFilterEnum[] | null;
  sortBy?: ServiceUnitsSortBy;
  clients?: (string | null)[] | null;
}
