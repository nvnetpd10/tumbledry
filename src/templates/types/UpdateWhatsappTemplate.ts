/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { WhatsappTemplateCode, WhatsappTemplateInput, TemplateWhatsappType } from "../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: UpdateTemplate
// ====================================================

export interface UpdateWhatsappTemplate_whatsappTemplateUpdate_whatsappTemplate_metadata {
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

export interface UpdateWhatsappTemplate_whatsappTemplateUpdate_whatsappTemplate_privateMetadata {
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

export interface UpdateWhatsappTemplate_whatsappTemplateUpdate_whatsappTemplate {
  __typename: "WhatsappTemplateType";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  isEnabled: boolean;
  templateContent: string;
  metadata: (UpdateWhatsappTemplate_whatsappTemplateUpdate_whatsappTemplate_metadata | null)[];
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (UpdateWhatsappTemplate_whatsappTemplateUpdate_whatsappTemplate_privateMetadata | null)[];
  templateType: TemplateWhatsappType | null;
  name?: string | null;
}

export interface UpdateWhatsappTemplate_whatsappTemplateUpdate_errors {
   __typename: "WhatsappTemplateError";
   /**
    * The error code.
    */
   code: WhatsappTemplateCode;
   /**
    * The error message.
    */
  field: string | null;
  /**
   * The error message.
   */
  message: string | null;
}

export interface UpdateWhatsappTemplate_whatsappTemplateUpdate {
  __typename: "WhatsappTemplateUpdate";
  whatsappTemplate: UpdateWhatsappTemplate_whatsappTemplateUpdate_whatsappTemplate | null;
  errors: UpdateWhatsappTemplate_whatsappTemplateUpdate_errors[];
}

export interface UpdateWhatsappTemplate {
  /**
   * Updates a template.
   */
  whatsappTemplateUpdate: UpdateWhatsappTemplate_whatsappTemplateUpdate | null;
}

export interface UpdateWhatsappTemplateVariables {
  id: string;
  input: WhatsappTemplateInput;
}
