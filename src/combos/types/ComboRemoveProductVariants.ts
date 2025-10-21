/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ProductErrorCode } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: ComboRemoveProductVariants
// ====================================================

export interface ComboRemoveProductVariants_comboRemoveProductVariants_combo_variant_product {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface ComboRemoveProductVariants_comboRemoveProductVariants_combo_variant {
  __typename: "ProductVariant";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  product: ComboRemoveProductVariants_comboRemoveProductVariants_combo_variant_product;
}

export interface ComboRemoveProductVariants_comboRemoveProductVariants_combo {
  __typename: "ComboType";
  /**
   * The ID of the object.
   */
  id: string;
  createdAt: any;
  isPublished: boolean;
  variant: ComboRemoveProductVariants_comboRemoveProductVariants_combo_variant;
}

export interface ComboRemoveProductVariants_comboRemoveProductVariants_productErrors {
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

export interface ComboRemoveProductVariants_comboRemoveProductVariants {
  __typename: "ComboRemoveProductVariants";
  /**
   * Combo to which products will be added.
   */
  combo: ComboRemoveProductVariants_comboRemoveProductVariants_combo | null;
  productErrors: ComboRemoveProductVariants_comboRemoveProductVariants_productErrors[];
}

export interface ComboRemoveProductVariants {
  /**
   * Adds products to a combo.
   */
  comboRemoveProductVariants: ComboRemoveProductVariants_comboRemoveProductVariants | null;
}

export interface ComboRemoveProductVariantsVariables {
  id: string;
  variants: (string | null)[];
}
