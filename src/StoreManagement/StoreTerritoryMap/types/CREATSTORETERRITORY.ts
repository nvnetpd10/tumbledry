/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { TerritoryErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: CREATSTORETERRITORY
// ====================================================

export interface CREATSTORETERRITORY_createStoreTerritory_territory {
  __typename: "TerritoryType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string | null;
}

export interface CREATSTORETERRITORY_createStoreTerritory_territoryErrors {
  __typename: "TerritoryError";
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
  code: TerritoryErrorCode;
}

export interface CREATSTORETERRITORY_createStoreTerritory {
  __typename: "CreateStoreTerritory";
  /**
   * A Territory instance.
   */
  territory: CREATSTORETERRITORY_createStoreTerritory_territory | null;
  territoryErrors: CREATSTORETERRITORY_createStoreTerritory_territoryErrors[];
}

export interface CREATSTORETERRITORY {
  /**
   * Add Territory to Client/Store.
   */
  createStoreTerritory: CREATSTORETERRITORY_createStoreTerritory | null;
}

export interface CREATSTORETERRITORYVariables {
  storeId: string;
}
