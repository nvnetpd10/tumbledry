/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { CoordinatesInput, PolygonsErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: ADDPOLYGON
// ====================================================

export interface ADDPOLYGON_addPolygon_territory {
  __typename: "TerritoryType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string | null;
}

export interface ADDPOLYGON_addPolygon_polygonErrors {
  __typename: "PolygonError";
  /**
   * Name of a field that caused the error. A value of `null` indicates that the
   * error isn't associated with a particular field.
   */
  field: string | null;
  /**
   * The error message.
   */
  message: string | null;
  /**
   * The error code.
   */
  code: PolygonsErrorCode;
}

export interface ADDPOLYGON_addPolygon {
  __typename: "AddPolygon";
  /**
   * A Territory instance.
   */
  territory: ADDPOLYGON_addPolygon_territory | null;
  polygonErrors: ADDPOLYGON_addPolygon_polygonErrors[];
}

export interface ADDPOLYGON {
  /**
   * Add Polygon to Store.
   */
  addPolygon: ADDPOLYGON_addPolygon | null;
}

export interface ADDPOLYGONVariables {
  coordinates: (CoordinatesInput | null)[];
  description?: string | null;
  name?: string | null;
  territoryId: string;
}
