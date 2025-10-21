/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ServiceUnitsInput } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: UpdateService
// ====================================================

export interface UpdateService_serviceUpdate_serviceError {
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

export interface UpdateService_serviceUpdate_serviceUnit {
  __typename: "ServiceUnitsType";
  name: string | null;
  /**
   * The ID of the object.
   */
  id: string;
}

export interface UpdateService_serviceUpdate {
  __typename: "ServiceUpdate";
  serviceError: UpdateService_serviceUpdate_serviceError[];
  serviceUnit: UpdateService_serviceUpdate_serviceUnit | null;
}

export interface UpdateService {
  /**
   * Create Supported units.
   */
  serviceUpdate: UpdateService_serviceUpdate | null;
}

export interface UpdateServiceVariables {
  updateServiceId?: string | null;
  updateServiceInput?: ServiceUnitsInput | null;
}
