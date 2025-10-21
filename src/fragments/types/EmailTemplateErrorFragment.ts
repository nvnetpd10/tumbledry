/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { EmailTemplateCode } from "./../../types/globalTypes";

// ====================================================
// GraphQL fragment: EmailTemplateErrorFragment
// ====================================================

export interface EmailTemplateErrorFragment {
  __typename: "EmailTemplateError";
  /**
   * The error code.
   */
  code: EmailTemplateCode;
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
