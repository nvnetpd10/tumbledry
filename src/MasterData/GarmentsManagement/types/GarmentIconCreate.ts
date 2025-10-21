/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: GarmentIconCreate
// ====================================================

export interface GarmentIconCreate_garmentIconCreate_garment_icon {
  __typename: "Image";
  /**
   * The URL of the image.
   */
  url: string;
  /**
   * Alt text for an image.
   */
  alt: string | null;
}

export interface GarmentIconCreate_garmentIconCreate_garment {
  __typename: "GarmentType";
  /**
   * The main thumbnail Garment.
   */
  icon: GarmentIconCreate_garmentIconCreate_garment_icon | null;
  /**
   * The ID of the object.
   */
  id: string;
}

export interface GarmentIconCreate_garmentIconCreate {
  __typename: "GarmentIconCreate";
  garment: GarmentIconCreate_garmentIconCreate_garment | null;
}

export interface GarmentIconCreate {
  /**
   * Reorder the products of a collection.
   */
  garmentIconCreate: GarmentIconCreate_garmentIconCreate | null;
}

export interface GarmentIconCreateVariables {
  garmentIconCreateId: string;
  garmentIconImage: any;
}
