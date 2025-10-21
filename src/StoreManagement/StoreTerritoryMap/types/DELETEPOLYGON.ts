/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { PolygonsErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: DELETEPOLYGON
// ====================================================

export interface DELETEPOLYGON_deletePolygon_polygonErrors {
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

export interface DELETEPOLYGON_deletePolygon {
  __typename: "DeletePolygon";
  /**
   * Indicates if the deletion was successful.
   */
  success: boolean | null;
  polygonErrors: DELETEPOLYGON_deletePolygon_polygonErrors[];
}

export interface DELETEPOLYGON {
  /**
   * Delete a Polygon from Store.
   */
  deletePolygon: DELETEPOLYGON_deletePolygon | null;
}

export interface DELETEPOLYGONVariables {
  polygonId: string;
}
