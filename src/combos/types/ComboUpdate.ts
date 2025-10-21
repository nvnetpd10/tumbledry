/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ComboCreateInput, ProductErrorCode } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: ComboUpdate
// ====================================================

export interface ComboUpdate_comboUpdate_combo_variant_product {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface ComboUpdate_comboUpdate_combo_variant {
  __typename: "ProductVariant";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  product: ComboUpdate_comboUpdate_combo_variant_product;
}

export interface ComboUpdate_comboUpdate_combo {
  __typename: "ComboType";
  /**
   * The ID of the object.
   */
  id: string;
  createdAt: any;
  isPublished: boolean;
  variant: ComboUpdate_comboUpdate_combo_variant;
}

export interface ComboUpdate_comboUpdate_productErrors {
  __typename: "ProductError";
  /**
   * The error code.
   */
  code: ProductErrorCode;
  /**
   * Name of a field that caused the error. A value of `null` indicates that the
   * error isn't associated with a particular field.
   */
  field: string | null;
  /**
   * The error message.
   */
  message: string | null;
}

export interface ComboUpdate_comboUpdate {
  __typename: "ComboUpdate";
  combo: ComboUpdate_comboUpdate_combo | null;
  productErrors: ComboUpdate_comboUpdate_productErrors[];
}

export interface ComboUpdate {
  /**
   * Updates a combo.
   */
  comboUpdate: ComboUpdate_comboUpdate | null;
}

export interface ComboUpdateVariables {
  id: string;
  input: ComboCreateInput;
}
