/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { EmailTemplateCode, EmailTemplateInput, TemplateMailType } from "../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: UpdateTemplate
// ====================================================

export interface UpdateTemplate_emailTemplateUpdate_emailTemplate_metadata {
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

export interface UpdateTemplate_emailTemplateUpdate_emailTemplate_privateMetadata {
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

export interface UpdateTemplate_emailTemplateUpdate_emailTemplate {
  __typename: "EmailTemplateType";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  isEnabled: boolean;
  htmlBody: string;
  metadata: (UpdateTemplate_emailTemplateUpdate_emailTemplate_metadata | null)[];
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (UpdateTemplate_emailTemplateUpdate_emailTemplate_privateMetadata | null)[];
  subject: string;
  text: string;
  mailType: TemplateMailType | null;
  cc: string | null;
  sender: string | null;
  name?: string | null;
}

export interface UpdateTemplate_emailTemplateUpdate_errors {
   __typename: "EmailTemplateError";
   /**
    * The error code.
    */
   code: EmailTemplateCode;
   /**
    * The error message.
    */
  field: string | null;
  /**
   * The error message.
   */
  message: string | null;
}

export interface UpdateTemplate_emailTemplateUpdate {
  __typename: "EmailTemplateUpdate";
  emailTemplate: UpdateTemplate_emailTemplateUpdate_emailTemplate | null;
  errors: UpdateTemplate_emailTemplateUpdate_errors[];
}

export interface UpdateTemplate {
  /**
   * Updates a template.
   */
  emailTemplateUpdate: UpdateTemplate_emailTemplateUpdate | null;
}

export interface UpdateTemplateVariables {
  id: string;
  input: EmailTemplateInput;
}
