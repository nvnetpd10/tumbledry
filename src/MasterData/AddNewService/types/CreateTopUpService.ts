/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { TopUpServiceCreateInput } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: CreateTopUpService
// ====================================================

export interface CreateTopUpService_createTopUpService_serviceErrors {
  __typename: "ServiceError";
  /**
   * Name of a field that caused the error. A value of `null` indicates that the
   * error isn't associated with a particular field.
   */
  field: string | null;
  /**
   * The error message.
   */
  message: string | null;
}

export interface CreateTopUpService_createTopUpService_serviceUnit {
  __typename: "ServiceUnitsType";
  name: string | null;
  /**
   * The ID of the object.
   */
  id: string;
}

export interface CreateTopUpService_createTopUpService {
  __typename: "CreateTopUpService";
  serviceErrors: CreateTopUpService_createTopUpService_serviceErrors[];
  serviceUnit: CreateTopUpService_createTopUpService_serviceUnit | null;
}

export interface CreateTopUpService {
  /**
   * Create Top Up service.
   */
  createTopUpService: CreateTopUpService_createTopUpService | null;
}

export interface CreateTopUpServiceVariables {
  topupServiceCreateInput?: TopUpServiceCreateInput | null;
}
