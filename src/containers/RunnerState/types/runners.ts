/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: runners
// ====================================================

export interface runners_runners_address {
  __typename: "Address";
  streetAddress1: string;
  cityArea: string;
  postalCode: string;
}

export interface runners_runners {
  __typename: "RunnerType";
  /**
   * Error message if any
   */
  errors: string | null;
  /**
   * Runner User ID
   */
  userId: string | null;
  /**
   * Runner First Name
   */
  runnerId: string | null;
  fullName: string | null;
  /**
   * Runner Phone
   */
  phone: string | null;
  /**
   * Runner Email
   */
  email: string | null;
  /**
   * Runner Address
   */
  address: runners_runners_address | null;
  /**
   * Runner Joined Date
   */
  joinedAt: any | null;
}

export interface runners {
  /**
   * List of all runners for a store
   */
  runners: (runners_runners | null)[] | null;
}

export interface runnersVariables {
  storeId: string;
}
