/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { PaymentChargeStatusEnum } from "./../../../types/globalTypes";

// ====================================================
// GraphQL query operation: GlobalSearchQuery
// ====================================================

export interface GlobalSearchQuery_globalSearch_orders {
  __typename: "Order";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * User-friendly number of an order.
   */
  number: string | null;
  /**
   * Email address of the customer.
   */
  userEmail: string | null;
  /**
   * Internal payment status.
   */
  paymentStatus: PaymentChargeStatusEnum | null;
}

export interface GlobalSearchQuery_globalSearch_products {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  slug: string;
}

export interface GlobalSearchQuery_globalSearch_customers {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  /**
   * The phone number of the user.
   */
  phone: string | null;
}

export interface GlobalSearchQuery_globalSearch_vouchers_rule {
  __typename: "VoucherRuleType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  slug: string;
}

export interface GlobalSearchQuery_globalSearch_vouchers {
  __typename: "VoucherRuleLinkType";
  /**
   * The ID of the object.
   */
  id: string;
  code: string;
  rule: GlobalSearchQuery_globalSearch_vouchers_rule;
}

export interface GlobalSearchQuery_globalSearch_shopmeta {
  __typename: "GlobalSearchShopMetaType";
  /**
   * Shopmeta Field name
   */
  fieldName: string | null;
  /**
   * Shopmeta Field Value
   */
  fieldValue: string | null;
}

export interface GlobalSearchQuery_globalSearch_blogs {
  __typename: "BlogType";
  /**
   * The ID of the object.
   */
  id: string;
  title: string;
  slug: string;
  isPublished: boolean;
}

export interface GlobalSearchQuery_globalSearch {
  __typename: "globalSearchType";
  /**
   * Search Order
   */
  orders: (GlobalSearchQuery_globalSearch_orders | null)[] | null;
  /**
   * Search Products
   */
  products: (GlobalSearchQuery_globalSearch_products | null)[] | null;
  /**
   * Customer search
   */
  customers: (GlobalSearchQuery_globalSearch_customers | null)[] | null;
  /**
   * Voucher Search
   */
  vouchers: (GlobalSearchQuery_globalSearch_vouchers | null)[] | null;
  /**
   * Shopmeta data
   */
  shopmeta: (GlobalSearchQuery_globalSearch_shopmeta | null)[] | null;
  /**
   * Blog data
   */
  blogs: (GlobalSearchQuery_globalSearch_blogs | null)[] | null;
}

export interface GlobalSearchQuery {
  /**
   * Search Value for global search.
   */
  globalSearch: GlobalSearchQuery_globalSearch | null;
}

export interface GlobalSearchQueryVariables {
  search?: string | null;
}
