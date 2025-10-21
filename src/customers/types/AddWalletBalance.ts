/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { WalletInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: AddWalletBalance
// ====================================================

export interface AddWalletBalance_addWalletBalance_wallet {
  __typename: "WalletType";
  /**
   * The ID of the object.
   */
  id: string;
  amount: number;
}

export interface AddWalletBalance_addWalletBalance {
  __typename: "AddWalletBalance";
  /**
   * A Wallet instance.
   */
  wallet: AddWalletBalance_addWalletBalance_wallet | null;
}

export interface AddWalletBalance {
  /**
   * Add Wallet Balance of a user
   */
  addWalletBalance: AddWalletBalance_addWalletBalance | null;
}

export interface AddWalletBalanceVariables {
  input: WalletInput;
}
