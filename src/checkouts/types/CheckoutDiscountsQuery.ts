/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: CheckoutDiscountsQuery
// ====================================================

export interface CheckoutDiscountsQuery_checkoutDiscounts {
  __typename: "DiscountsType";
  cashbackDiscount: any | null;
  couponDiscount: any | null;
  prepaidDiscount: any | null;
}

export interface CheckoutDiscountsQuery {
  checkoutDiscounts: CheckoutDiscountsQuery_checkoutDiscounts | null;
}

export interface CheckoutDiscountsQueryVariables {
  token?: any | null;
}
