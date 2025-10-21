/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ServiceUnitsCreateInput } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: CreateService
// ====================================================

export interface CreateService_serviceCreate_serviceErrors {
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

export interface CreateService_serviceCreate_serviceUnit {
  __typename: "ServiceUnitsType";
  name: string | null;
  /**
   * The ID of the object.
   */
  id: string;
}

export interface CreateService_serviceCreate {
  __typename: "ServiceCreate";
  serviceErrors: CreateService_serviceCreate_serviceErrors[];
  serviceUnit: CreateService_serviceCreate_serviceUnit | null;
}

export interface CreateService {
  /**
   * Create Supported units.
   */
  serviceCreate: CreateService_serviceCreate | null;
}

export interface CreateServiceVariables {
  serviceCreateInput?: ServiceUnitsCreateInput | null;
}
