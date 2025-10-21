/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: ComboRemoveProduct
// ====================================================

export interface ComboRemoveProduct_comboRemoveProduct_combo_product {
  __typename: "Product";
  name: string;
  /**
   * The ID of the object.
   */
  id: string;
}

export interface ComboRemoveProduct_comboRemoveProduct_combo_products {
  __typename: "ProductCountableConnection";
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
}

export interface ComboRemoveProduct_comboRemoveProduct_combo {
  __typename: "ComboType";
  /**
   * The ID of the object.
   */
  id: string;
  createdAt: any;
  isPublished: boolean;
  name: string;
  description: string;
  product: ComboRemoveProduct_comboRemoveProduct_combo_product;
  products: ComboRemoveProduct_comboRemoveProduct_combo_products;
}

export interface ComboRemoveProduct_comboRemoveProduct {
  __typename: "ComboRemoveProducts";
  /**
   * Combo to which products will be added.
   */
  combo: ComboRemoveProduct_comboRemoveProduct_combo | null;
}

export interface ComboRemoveProduct {
  /**
   * Adds products to a combo.
   */
  comboRemoveProduct: ComboRemoveProduct_comboRemoveProduct | null;
}

export interface ComboRemoveProductVariables {
  id: string;
  products: (string | null)[];
}
