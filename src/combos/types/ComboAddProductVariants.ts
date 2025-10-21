/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ProductErrorCode } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: ComboAddProductVariants
// ====================================================

export interface ComboAddProductVariants_comboAddProductVariants_combo_variant_product {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface ComboAddProductVariants_comboAddProductVariants_combo_variant {
  __typename: "ProductVariant";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  product: ComboAddProductVariants_comboAddProductVariants_combo_variant_product;
}

export interface ComboAddProductVariants_comboAddProductVariants_combo {
  __typename: "ComboType";
  /**
   * The ID of the object.
   */
  id: string;
  createdAt: any;
  isPublished: boolean;
  variant: ComboAddProductVariants_comboAddProductVariants_combo_variant;
}

export interface ComboAddProductVariants_comboAddProductVariants_productErrors {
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

export interface ComboAddProductVariants_comboAddProductVariants {
  __typename: "ComboAddProductVariants";
  /**
   * Combo to which products will be added.
   */
  combo: ComboAddProductVariants_comboAddProductVariants_combo | null;
  productErrors: ComboAddProductVariants_comboAddProductVariants_productErrors[];
}

export interface ComboAddProductVariants {
  /**
   * Adds products to a combo.
   */
  comboAddProductVariants: ComboAddProductVariants_comboAddProductVariants | null;
}

export interface ComboAddProductVariantsVariables {
  id: string;
  variants: (string | null)[];
}
