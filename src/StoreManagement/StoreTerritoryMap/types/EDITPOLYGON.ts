/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { CoordinatesInput, PolygonsErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: EDITPOLYGON
// ====================================================

export interface EDITPOLYGON_editPolygon_polygon {
  __typename: "PolygonsType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string | null;
  description: string | null;
}

export interface EDITPOLYGON_editPolygon_polygonErrors {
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

export interface EDITPOLYGON_editPolygon {
  __typename: "EditPolygon";
  /**
   * A Territory instance.
   */
  polygon: EDITPOLYGON_editPolygon_polygon | null;
  polygonErrors: EDITPOLYGON_editPolygon_polygonErrors[];
}

export interface EDITPOLYGON {
  /**
   * Edit Polygon to Store.
   */
  editPolygon: EDITPOLYGON_editPolygon | null;
}

export interface EDITPOLYGONVariables {
  coordinates: (CoordinatesInput | null)[];
  description?: string | null;
  name?: string | null;
  polygonId: string;
}
