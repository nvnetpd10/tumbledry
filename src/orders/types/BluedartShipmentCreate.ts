/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: BluedartShipmentCreate
// ====================================================

export interface BluedartShipmentCreate_bluedartShipmentCreate {
  __typename: "BluedartShipmentCreate";
}

export interface BluedartShipmentCreate {
  /**
   * Creates Shipments for Bluedart.
   */
  bluedartShipmentCreate: BluedartShipmentCreate_bluedartShipmentCreate | null;
}

export interface BluedartShipmentCreateVariables {
  orders?: (string | null)[] | null;
}
