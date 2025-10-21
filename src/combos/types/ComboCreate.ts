/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ComboCreateInput, ProductErrorCode } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: ComboCreate
// ====================================================

export interface ComboCreate_comboCreate_combo_variant_product {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface ComboCreate_comboCreate_combo_variant {
  __typename: "ProductVariant";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  product: ComboCreate_comboCreate_combo_variant_product;
}

export interface ComboCreate_comboCreate_combo {
  __typename: "ComboType";
  /**
   * The ID of the object.
   */
  id: string;
  createdAt: any;
  isPublished: boolean;
  variant: ComboCreate_comboCreate_combo_variant;
}

export interface ComboCreate_comboCreate_productErrors {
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

export interface ComboCreate_comboCreate {
  __typename: "ComboCreate";
  combo: ComboCreate_comboCreate_combo | null;
  productErrors: ComboCreate_comboCreate_productErrors[];
}

export interface ComboCreate {
  /**
   * Creates a new combo.
   */
  comboCreate: ComboCreate_comboCreate | null;
}

export interface ComboCreateVariables {
  input: ComboCreateInput;
}
