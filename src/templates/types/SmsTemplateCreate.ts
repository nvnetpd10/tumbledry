/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { SmsTemplateInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: SmsTemplateCreate
// ====================================================

export interface SmsTemplateCreate_smsTemplateCreate_smsTemplate_updatedBy {
  __typename: "User";
  email: string;
  firstName: string;
  isStaff: boolean;
}

export interface SmsTemplateCreate_smsTemplateCreate_smsTemplate_client {
  __typename: "Client";
  clientName: string | null;
  platform: string | null;
  storeUrl: string | null;
}

export interface SmsTemplateCreate_smsTemplateCreate_smsTemplate {
  __typename: "SmsTemplateType";
  /**
   * The ID of the object.
   */
  id: string;
  templateContent: string | null;
  templateType: string;
  isEnabled: boolean;
  createdAt: any;
  updatedAt: any;
  smsRoute: string;
  updatedBy: SmsTemplateCreate_smsTemplateCreate_smsTemplate_updatedBy | null;
  previousTemplate: string | null;
  smsTemplateId: string;
  client: SmsTemplateCreate_smsTemplateCreate_smsTemplate_client | null;
}

export interface SmsTemplateCreate_smsTemplateCreate_smsTemplateErrors {
  __typename: "SmsTemplateError";
  /**
   * The error message.
   */
  message: string | null;
}

export interface SmsTemplateCreate_smsTemplateCreate {
  __typename: "SmsTemplateCreate";
  /**
   * An sms Template instance
   */
  smsTemplate: SmsTemplateCreate_smsTemplateCreate_smsTemplate | null;
  smsTemplateErrors: SmsTemplateCreate_smsTemplateCreate_smsTemplateErrors[];
}

export interface SmsTemplateCreate {
  /**
   * Create a new sms template instance
   */
  smsTemplateCreate: SmsTemplateCreate_smsTemplateCreate | null;
}

export interface SmsTemplateCreateVariables {
  client: string;
  input?: SmsTemplateInput | null;
}
