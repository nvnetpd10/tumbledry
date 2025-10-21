/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: SmsTemplate
// ====================================================

export interface SmsTemplate_smsTemplate_metadata {
  __typename: "MetadataItemV2";
  /**
   * Key of a metadata item.
   */
  key: string;
  /**
   * Value of a metadata item.
   */
  value: string;
}

export interface SmsTemplate_smsTemplate_privateMetadata {
  __typename: "MetadataItemV2";
  /**
   * Key of a metadata item.
   */
  key: string;
  /**
   * Value of a metadata item.
   */
  value: string;
}

export interface SmsTemplate_smsTemplate_updatedBy {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  lastLogin: any | null;
  email: string;
  firstName: string;
  lastName: string;
}

export interface SmsTemplate_smsTemplate {
  __typename: "SmsTemplateType";
  /**
   * The ID of the object.
   */
  id: string;
  name: string | null;
  isEnabled: boolean;
  templateContent: string | null;
  templateType: string;
  createdAt: any;
  updatedAt: any;
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (SmsTemplate_smsTemplate_metadata | null)[];
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (SmsTemplate_smsTemplate_privateMetadata | null)[];
  previousTemplate: string | null;
  updatedBy: SmsTemplate_smsTemplate_updatedBy | null;
  /**
   * sms type enum list
   */
  smsTypeList: (string | null)[] | null;
}

export interface SmsTemplate {
  /**
   * Look up a sms Template by ID.
   */
  smsTemplate: SmsTemplate_smsTemplate | null;
}

export interface SmsTemplateVariables {
  id?: string | null;
}
