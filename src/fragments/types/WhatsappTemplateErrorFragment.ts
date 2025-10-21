/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { WhatsappTemplateCode } from "./../../types/globalTypes";

// ====================================================
// GraphQL fragment: WhatsappTemplateErrorFragment
// ====================================================

export interface WhatsappTemplateErrorFragment {
  __typename: "WhatsappTemplateError";
  /**
   * The error code.
   */
  code: WhatsappTemplateCode;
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
