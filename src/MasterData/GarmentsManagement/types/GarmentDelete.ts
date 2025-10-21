/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: GarmentDelete
// ====================================================

export interface GarmentDelete_garmentDelete_garment {
  __typename: "GarmentType";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface GarmentDelete_garmentDelete {
  __typename: "GarmentDelete";
  garment: GarmentDelete_garmentDelete_garment | null;
}

export interface GarmentDelete {
  /**
   * Delete a garment.
   */
  garmentDelete: GarmentDelete_garmentDelete | null;
}

export interface GarmentDeleteVariables {
  garmentDeleteId: string;
}
