/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL fragment: ComboFragment
// ====================================================

export interface ComboFragment_variant_product {
  __typename: "Product";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface ComboFragment_variant {
  __typename: "ProductVariant";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
  product: ComboFragment_variant_product;
}

export interface ComboFragment {
  __typename: "ComboType";
  /**
   * The ID of the object.
   */
  id: string;
  createdAt: any;
  isPublished: boolean;
  variant: ComboFragment_variant;
}
