/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ServiceErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: deleteService
// ====================================================

export interface deleteService_serviceDelete_serviceUnit {
  __typename: "ServiceUnitsType";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface deleteService_serviceDelete_serviceError {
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
  /**
   * The error code.
   */
  code: ServiceErrorCode;
}

export interface deleteService_serviceDelete {
  __typename: "ServiceDelete";
  serviceUnit: deleteService_serviceDelete_serviceUnit | null;
  serviceError: deleteService_serviceDelete_serviceError[];
}

export interface deleteService {
  /**
   * Create Supported units.
   */
  serviceDelete: deleteService_serviceDelete | null;
}

export interface deleteServiceVariables {
  deleteServiceId: string;
}
