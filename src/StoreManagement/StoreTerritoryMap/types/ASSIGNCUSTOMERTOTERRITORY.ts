/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { TerritoryStatus, TerritoryErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: ASSIGNCUSTOMERTOTERRITORY
// ====================================================

export interface ASSIGNCUSTOMERTOTERRITORY_assignCustomerToTerritory_territory {
  __typename: "TerritoryType";
  /**
   * The ID of the object.
   */
  id: string;
  status: TerritoryStatus;
  name: string | null;
}

export interface ASSIGNCUSTOMERTOTERRITORY_assignCustomerToTerritory_territoryErrors {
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

export interface ASSIGNCUSTOMERTOTERRITORY_assignCustomerToTerritory {
  __typename: "AssignCustomerToTerritory";
  /**
   * A Territory instance.
   */
  territory: ASSIGNCUSTOMERTOTERRITORY_assignCustomerToTerritory_territory | null;
  territoryErrors: ASSIGNCUSTOMERTOTERRITORY_assignCustomerToTerritory_territoryErrors[];
}

export interface ASSIGNCUSTOMERTOTERRITORY {
  /**
   * Approve territory from draft to live.
   */
  assignCustomerToTerritory: ASSIGNCUSTOMERTOTERRITORY_assignCustomerToTerritory | null;
}

export interface ASSIGNCUSTOMERTOTERRITORYVariables {
  customerIds?: (string | null)[] | null;
  territoryId?: string | null;
}
