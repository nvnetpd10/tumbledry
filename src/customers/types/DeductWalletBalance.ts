/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { WalletInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: DeductWalletBalance
// ====================================================

export interface DeductWalletBalance_deductWalletBalance_wallet {
  __typename: "WalletType";
  /**
   * The ID of the object.
   */
  id: string;
  amount: number;
}

export interface DeductWalletBalance_deductWalletBalance {
  __typename: "DecuctWalletBalance";
  /**
   * A Wallet instance.
   */
  wallet: DeductWalletBalance_deductWalletBalance_wallet | null;
}

export interface DeductWalletBalance {
  /**
   * Deduct Wallet Balance
   */
  deductWalletBalance: DeductWalletBalance_deductWalletBalance | null;
}

export interface DeductWalletBalanceVariables {
  input: WalletInput;
}
