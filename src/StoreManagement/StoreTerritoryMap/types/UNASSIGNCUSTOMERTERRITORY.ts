/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: UNASSIGNCUSTOMERTERRITORY
// ====================================================

export interface UNASSIGNCUSTOMERTERRITORY_unassignCustomerTerritory_customers {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
}

export interface UNASSIGNCUSTOMERTERRITORY_unassignCustomerTerritory {
  __typename: "UnAssignCustomerToTerritory";
  customers: (UNASSIGNCUSTOMERTERRITORY_unassignCustomerTerritory_customers | null)[] | null;
}

export interface UNASSIGNCUSTOMERTERRITORY {
  /**
   * Approve territory from draft to live.
   */
  unassignCustomerTerritory: UNASSIGNCUSTOMERTERRITORY_unassignCustomerTerritory | null;
}

export interface UNASSIGNCUSTOMERTERRITORYVariables {
  customerIds?: (string | null)[] | null;
}
