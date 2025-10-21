/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { PeriodicTaskErrorCode } from "./../../types/globalTypes";

// ====================================================
// GraphQL fragment: PeriodicTaskErrorFragment
// ====================================================

export interface PeriodicTaskErrorFragment {
  __typename: "PeriodicTaskError";
  /**
   * The error code.
   */
  code: PeriodicTaskErrorCode;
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
