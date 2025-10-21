/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { SmsTemplateInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: smsTemplateUpdate
// ====================================================

export interface smsTemplateUpdate_smsTemplateUpdate_smsTemplate_client {
  __typename: "Client";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface smsTemplateUpdate_smsTemplateUpdate_smsTemplate {
  __typename: "SmsTemplateType";
  client: smsTemplateUpdate_smsTemplateUpdate_smsTemplate_client | null;
  /**
   * The ID of the object.
   */
  id: string;
  isEnabled: boolean;
  templateContent: string | null;
}

export interface smsTemplateUpdate_smsTemplateUpdate_smsTemplateErrors {
  __typename: "SmsTemplateError";
  /**
   * The error message.
   */
  message: string | null;
}

export interface smsTemplateUpdate_smsTemplateUpdate {
  __typename: "SmsTemplateUpdate";
  /**
   * An sms Template instance
   */
  smsTemplate: smsTemplateUpdate_smsTemplateUpdate_smsTemplate | null;
  smsTemplateErrors: smsTemplateUpdate_smsTemplateUpdate_smsTemplateErrors[];
}

export interface smsTemplateUpdate {
  /**
   * Update an sms template instance
   */
  smsTemplateUpdate: smsTemplateUpdate_smsTemplateUpdate | null;
}

export interface smsTemplateUpdateVariables {
  client: string;
  id: string;
  input?: SmsTemplateInput | null;
}
