/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { GarmentCreateInput } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: UpdateGarment
// ====================================================

export interface UpdateGarment_garmentUpdate_garmentsErrors {
  __typename: "GarmentsError";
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

export interface UpdateGarment_garmentUpdate_garment {
  __typename: "GarmentType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string;
}

export interface UpdateGarment_garmentUpdate {
  __typename: "GarmentUpdate";
  garmentsErrors: UpdateGarment_garmentUpdate_garmentsErrors[];
  garment: UpdateGarment_garmentUpdate_garment | null;
}

export interface UpdateGarment {
  /**
   * Update a Garment.
   */
  garmentUpdate: UpdateGarment_garmentUpdate | null;
}

export interface UpdateGarmentVariables {
  garmentUpdateId: string;
  updateGarmentInput?: GarmentCreateInput | null;
}
