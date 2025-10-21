/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { RunnerInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: runnerCreate
// ====================================================

export interface runnerCreate_runnerCreate_runner {
  __typename: "RunnerType";
  /**
   * Operation status
   */
  success: boolean | null;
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
  fullName: string | null;
  /**
   * Runner Email
   */
  email: string | null;
  /**
   * Runner Client
   */
  storeCode: string | null;
  /**
   * Runner Joined Date
   */
  joinedAt: any | null;
  /**
   * Runner Phone
   */
  phone: string | null;
}

export interface runnerCreate_runnerCreate_runnerErrors {
  __typename: "RunnerError";
  /**
   * The error message.
   */
  message: string | null;
  /**
   * Name of a field that caused the error. A value of `null` indicates that the
   * error isn't associated with a particular field.
   */
  field: string | null;
}

export interface runnerCreate_runnerCreate {
  __typename: "RunnerCreate";
  runner: runnerCreate_runnerCreate_runner | null;
  runnerErrors: runnerCreate_runnerCreate_runnerErrors[];
}

export interface runnerCreate {
  /**
   * Create a Runner
   */
  runnerCreate: runnerCreate_runnerCreate | null;
}

export interface runnerCreateVariables {
  input: RunnerInput;
}
