/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: OrderCashback
// ====================================================

export interface OrderCashback_cashback {
  __typename: "CashbackType";
  amount: any | null;
  willAddOn: any | null;
}

export interface OrderCashback {
  cashback: OrderCashback_cashback | null;
}

export interface OrderCashbackVariables {
  orderToken?: any | null;
  checkoutToken?: any | null;
}
