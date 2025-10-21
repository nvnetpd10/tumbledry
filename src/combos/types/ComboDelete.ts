/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ProductErrorCode } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: ComboDelete
// ====================================================

export interface ComboDelete_comboDelete_combo_variant_product {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface ComboDelete_comboDelete_combo_variant {
  __typename: "ProductVariant";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  product: ComboDelete_comboDelete_combo_variant_product;
}

export interface ComboDelete_comboDelete_combo {
  __typename: "ComboType";
  /**
   * The ID of the object.
   */
  id: string;
  createdAt: any;
  isPublished: boolean;
  variant: ComboDelete_comboDelete_combo_variant;
}

export interface ComboDelete_comboDelete_productErrors {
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

export interface ComboDelete_comboDelete {
  __typename: "ComboDelete";
  combo: ComboDelete_comboDelete_combo | null;
  productErrors: ComboDelete_comboDelete_productErrors[];
}

export interface ComboDelete {
  /**
   * Deletes a combo.
   */
  comboDelete: ComboDelete_comboDelete | null;
}

export interface ComboDeleteVariables {
  id: string;
}
