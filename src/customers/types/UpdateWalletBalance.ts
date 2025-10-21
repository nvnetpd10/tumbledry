/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { WalletInput } from "../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: UpdateWalletBalance
// ====================================================

export interface UpdateWalletBalance_walletBalanceUpdate_wallet {
  __typename: "WalletType";
  /**
   * The ID of the object.
   */
  id: string;
  amount: number;
}

export interface UpdateWalletBalance_walletBalanceUpdate {
  __typename: "WalletBalanceUpdate";
  /**
   * A Wallet instance.
   */
  wallet: UpdateWalletBalance_walletBalanceUpdate_wallet | null;
}

export interface UpdateWalletBalance {
  /**
   * Add/Sub Wallet Balance of a user
   */
  walletBalanceUpdate: UpdateWalletBalance_walletBalanceUpdate | null;
}

export interface UpdateWalletBalanceVariables {
  input: WalletInput;
}
