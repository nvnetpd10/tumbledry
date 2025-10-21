/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { GarmentCreateInput } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: AddNewGarment
// ====================================================

export interface AddNewGarment_garmentCreate_garment {
  __typename: "GarmentType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface AddNewGarment_garmentCreate_garmentsErrors {
  __typename: "GarmentsError";
  /**
   * The error message.
   */
  message: string | null;
}

export interface AddNewGarment_garmentCreate {
  __typename: "GarmentCreate";
  garment: AddNewGarment_garmentCreate_garment | null;
  garmentsErrors: AddNewGarment_garmentCreate_garmentsErrors[];
}

export interface AddNewGarment {
  /**
   * Create a Garment.
   */
  garmentCreate: AddNewGarment_garmentCreate | null;
}

export interface AddNewGarmentVariables {
  createGarmentInput?: GarmentCreateInput | null;
}
