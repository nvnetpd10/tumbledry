/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: ComboAddProduct
// ====================================================

export interface ComboAddProduct_comboAddProduct_combo_product {
  __typename: "Product";
  name: string;
  /**
   * The ID of the object.
   */
  id: string;
}

export interface ComboAddProduct_comboAddProduct_combo_products {
  __typename: "ProductCountableConnection";
  /**
   * A total count of items in the collection.
   */
  totalCount: number | null;
}

export interface ComboAddProduct_comboAddProduct_combo {
  __typename: "ComboType";
  /**
   * The ID of the object.
   */
  id: string;
  createdAt: any;
  isPublished: boolean;
  name: string;
  description: string;
  product: ComboAddProduct_comboAddProduct_combo_product;
  products: ComboAddProduct_comboAddProduct_combo_products;
}

export interface ComboAddProduct_comboAddProduct {
  __typename: "ComboAddProducts";
  /**
   * Combo to which products will be added.
   */
  combo: ComboAddProduct_comboAddProduct_combo | null;
}

export interface ComboAddProduct {
  /**
   * Adds products to a combo.
   */
  comboAddProduct: ComboAddProduct_comboAddProduct | null;
}

export interface ComboAddProductVariables {
  id: string;
  products: (string | null)[];
}
