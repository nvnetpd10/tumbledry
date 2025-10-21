/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { SmsTemplateCode } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: SmsTemplateDelete
// ====================================================

export interface SmsTemplateDelete_smsTemplateDelete_smsTemplate {
  __typename: "SmsTemplateType";
  templateType: string;
  isEnabled: boolean;
}

export interface SmsTemplateDelete_smsTemplateDelete_smsTemplateErrors {
  __typename: "SmsTemplateError";
  /**
   * The error code.
   */
  code: SmsTemplateCode;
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

export interface SmsTemplateDelete_smsTemplateDelete {
  __typename: "SmsTemplateDelete";
  /**
   * An sms Template instance
   */
  smsTemplate: SmsTemplateDelete_smsTemplateDelete_smsTemplate | null;
  smsTemplateErrors: SmsTemplateDelete_smsTemplateDelete_smsTemplateErrors[];
}

export interface SmsTemplateDelete {
  /**
   * Delete a template instance
   */
  smsTemplateDelete: SmsTemplateDelete_smsTemplateDelete | null;
}

export interface SmsTemplateDeleteVariables {
  id: string;
}
