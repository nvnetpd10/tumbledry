/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { GarmentCategoryInput, GarmentsErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: garmentCategoryCreate
// ====================================================

export interface garmentCategoryCreate_garmentCategoryCreate_garmentsErrors {
  __typename: "GarmentsError";
  /**
   * The error code.
   */
  code: GarmentsErrorCode;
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

export interface garmentCategoryCreate_garmentCategoryCreate_garmentCategory {
  __typename: "GarmentCategoryType";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface garmentCategoryCreate_garmentCategoryCreate {
  __typename: "GarmentCategoryCreate";
  garmentsErrors: garmentCategoryCreate_garmentCategoryCreate_garmentsErrors[];
  garmentCategory: garmentCategoryCreate_garmentCategoryCreate_garmentCategory | null;
}

export interface garmentCategoryCreate {
  /**
   * Create a Garment Category.
   */
  garmentCategoryCreate: garmentCategoryCreate_garmentCategoryCreate | null;
}

export interface garmentCategoryCreateVariables {
  garmentCategoryCreateInput?: GarmentCategoryInput | null;
}
