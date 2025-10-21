/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { DiscountValueTypeEnum, VoucherTypeEnum } from "./../../types/globalTypes";
import { VoucherRulesList_voucherRule_edges_node_links } from "./VoucherRulesList";
// import { VoucherRulesList_vouchers_edges_node_links } from "./VoucherList";

// ====================================================
// GraphQL query operation: VoucherDetails
// ====================================================

export interface VoucherDetails_voucher_countries {
  __typename: "CountryDisplay";
  code: string;
  country: string;
}

export interface VoucherDetails_voucher_minSpent {
  __typename: "Money";
  currency: string;
  amount: number;
}

export interface VoucherDetails_voucher_products_edges_node_productType {
  __typename: "ProductType";
  id: string;
  name: string;
}

export interface VoucherDetails_voucher_products_edges_node_thumbnail {
  __typename: "Image";
  url: string;
}

export interface VoucherDetails_voucher_products_edges_node {
  __typename: "Product";
  id: string;
  name: string;
  productType: VoucherDetails_voucher_products_edges_node_productType;
  isPublished: boolean;
  thumbnail: VoucherDetails_voucher_products_edges_node_thumbnail | null;
}

export interface VoucherDetails_voucher_products_edges {
  __typename: "ProductCountableEdge";
  node: VoucherDetails_voucher_products_edges_node;
}

export interface VoucherDetails_voucher_products_pageInfo {
  __typename: "PageInfo";
  endCursor: string | null;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor: string | null;
}

export interface VoucherDetails_voucher_products {
  __typename: "ProductCountableConnection";
  edges: VoucherDetails_voucher_products_edges[];
  totalCount: number | null;
  pageInfo: VoucherDetails_voucher_products_pageInfo;
}

export interface VoucherDetails_voucher_collections_edges_node_products {
  __typename: "ProductCountableConnection";
  totalCount: number | null;
}

export interface VoucherDetails_voucher_collections_edges_node {
  __typename: "Collection";
  id: string;
  name: string;
  products: VoucherDetails_voucher_collections_edges_node_products | null;
}

export interface VoucherDetails_voucher_collections_edges {
  __typename: "CollectionCountableEdge";
  node: VoucherDetails_voucher_collections_edges_node;
}

export interface VoucherDetails_voucher_collections_pageInfo {
  __typename: "PageInfo";
  endCursor: string | null;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor: string | null;
}

export interface VoucherDetails_voucher_collections {
  __typename: "CollectionCountableConnection";
  edges: VoucherDetails_voucher_collections_edges[];
  totalCount: number | null;
  pageInfo: VoucherDetails_voucher_collections_pageInfo;
}

export interface VoucherDetails_voucher_categories_edges_node_products {
  __typename: "ProductCountableConnection";
  totalCount: number | null;
}

export interface VoucherDetails_voucher_categories_edges_node {
  __typename: "Category";
  id: string;
  name: string;
  products: VoucherDetails_voucher_categories_edges_node_products | null;
}

export interface VoucherDetails_voucher_categories_edges {
  __typename: "CategoryCountableEdge";
  node: VoucherDetails_voucher_categories_edges_node;
}

export interface VoucherDetails_voucher_categories_pageInfo {
  __typename: "PageInfo";
  endCursor: string | null;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor: string | null;
}

export interface VoucherDetails_voucher_categories {
  __typename: "CategoryCountableConnection";
  edges: VoucherDetails_voucher_categories_edges[];
  totalCount: number | null;
  pageInfo: VoucherDetails_voucher_categories_pageInfo;
}

export interface VoucherDetails_voucher {
  __typename: "Voucher";
  id: string;
  code: string;
  isDefaultCoupon: boolean;
  ruleName: string;
  ruleDescription: string;
  actionType: string;
  actionJson: string;
  conditionJson: string;
  usePerCustomer: string;
  maxUsage: string;
  isEnabled: boolean;
  freeProductQty: number;
  freeProductSku: string;
  freeProductIsMultiple: boolean;
  freeProductStepQuantity: number;
  validSku: "";
  countOfItemsEnabled: boolean;
  minCount: number;
  maxCount: number;
  checkoutTotalEnabled: boolean;
  minAmount: number;
  maxAmount: number;
  startDate: any;
  endDate: any | null;
  usageLimit: number | null;
  discountValueType: DiscountValueTypeEnum;
  discountValue: number;
  countries: (VoucherDetails_voucher_countries | null)[] | null;
  minSpent: VoucherDetails_voucher_minSpent | null;
  minCheckoutItemsQuantity: number | null;
  type: VoucherTypeEnum;
  used: number;
  applyOncePerOrder: boolean;
  applyOncePerCustomer: boolean;
  products: VoucherDetails_voucher_products | null;
  collections: VoucherDetails_voucher_collections | null;
  categories: VoucherDetails_voucher_categories | null;
}

export interface VoucherDetails {
  voucher: VoucherDetails_voucher | null;
}

export interface VoucherRuleDetails {
  voucherRule: VoucherRuleDetails_details | null;
}

export interface VoucherRuleDetails_details {
  edges: VoucherRuleDetails_details_edges[];
}

export interface VoucherRuleDetails_details_edges {
  node: VoucherRuleDetails_details_edges_node_details;
}

export interface VoucherRuleDetails_details_edges_node_details {
  name: string;
  description: string;
  isEnabled: boolean;
  id: string;
  action: string;
  condition: string;
  maxUsage: string;
  usePerCustomer: string;
  isDefault: boolean;
  startDate: string;
  endDate: string;
  links: VoucherRulesList_voucherRule_edges_node_links
}

export interface VoucherDetailsVariables {
  id: string;
  after?: string | null;
  before?: string | null;
  first?: number | null;
  last?: number | null;
}
