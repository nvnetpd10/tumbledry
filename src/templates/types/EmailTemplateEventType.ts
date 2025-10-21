/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: EmailTemplateEventType
// ====================================================

export interface EmailTemplateEventType_emailTemplatesEventsList_mailTypeList_emailTemplates_metadata {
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

export interface EmailTemplateEventType_emailTemplatesEventsList_mailTypeList_emailTemplates_privateMetadata {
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

export interface EmailTemplateEventType_emailTemplatesEventsList_mailTypeList_emailTemplates_updatedBy {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface EmailTemplateEventType_emailTemplatesEventsList_mailTypeList_emailTemplates {
  __typename: "EmailTemplateType";
  /**
   * The ID of the object.
   */
  id: string;
  isEnabled: boolean;
  subject: string;
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (EmailTemplateEventType_emailTemplatesEventsList_mailTypeList_emailTemplates_metadata | null)[];
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (EmailTemplateEventType_emailTemplatesEventsList_mailTypeList_emailTemplates_privateMetadata | null)[];
  htmlBody: string;
  text: string | null;
  sender: string;
  cc: string | null;
  mailType: string;
  name: string | null;
  createdAt: any;
  updatedAt: any;
  previousTemplate: string | null;
  updatedBy: EmailTemplateEventType_emailTemplatesEventsList_mailTypeList_emailTemplates_updatedBy | null;
  /**
   * Mail type enum list
   */
  mailTypeList: (string | null)[] | null;
}

export interface EmailTemplateEventType_emailTemplatesEventsList_mailTypeList {
  __typename: "MailType";
  mailType: string | null;
  /**
   * email template
   */
  emailTemplates: (EmailTemplateEventType_emailTemplatesEventsList_mailTypeList_emailTemplates | null)[] | null;
}

export interface EmailTemplateEventType_emailTemplatesEventsList {
  __typename: "EmailTemplateEventType";
  /**
   * Mail template type data
   */
  mailTypeList: (EmailTemplateEventType_emailTemplatesEventsList_mailTypeList | null)[] | null;
}

export interface EmailTemplateEventType {
  emailTemplatesEventsList: EmailTemplateEventType_emailTemplatesEventsList | null;
}

export interface EmailTemplateEventTypeVariables {
  mailType?: string | null;
}
