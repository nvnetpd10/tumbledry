/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { EmailTemplateInput, EmailTemplateCode } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: EmailTemplateUpdate
// ====================================================

export interface EmailTemplateUpdate_emailTemplateUpdate_emailTemplate_metadata {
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

export interface EmailTemplateUpdate_emailTemplateUpdate_emailTemplate_privateMetadata {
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

export interface EmailTemplateUpdate_emailTemplateUpdate_emailTemplate_updatedBy {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface EmailTemplateUpdate_emailTemplateUpdate_emailTemplate {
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
  metadata: (EmailTemplateUpdate_emailTemplateUpdate_emailTemplate_metadata | null)[];
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (EmailTemplateUpdate_emailTemplateUpdate_emailTemplate_privateMetadata | null)[];
  htmlBody: string;
  text: string | null;
  sender: string;
  cc: string | null;
  mailType: string;
  name: string | null;
  createdAt: any;
  updatedAt: any;
  previousTemplate: string | null;
  updatedBy: EmailTemplateUpdate_emailTemplateUpdate_emailTemplate_updatedBy | null;
  /**
   * Mail type enum list
   */
  mailTypeList: (string | null)[] | null;
}

export interface EmailTemplateUpdate_emailTemplateUpdate_errors {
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

export interface EmailTemplateUpdate_emailTemplateUpdate {
  __typename: "EmailTemplateUpdate";
  /**
   * An Email Template instance
   */
  emailTemplate: EmailTemplateUpdate_emailTemplateUpdate_emailTemplate | null;
  errors: EmailTemplateUpdate_emailTemplateUpdate_errors[];
}

export interface EmailTemplateUpdate {
  /**
   * Update an email template instance
   */
  emailTemplateUpdate: EmailTemplateUpdate_emailTemplateUpdate | null;
}

export interface EmailTemplateUpdateVariables {
  client: string;
  id: string;
  input?: EmailTemplateInput | null;
}
