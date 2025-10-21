/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { WhatsappTemplateCode, WhatsappTemplateInput, TemplateWhatsappType } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: CreateTemplate
// ====================================================

export interface CreateWhatsappTemplate_whatsappTemplateCreate_template_metadata {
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

export interface CreateWhatsappTemplate_whatsappTemplateCreate_template_privateMetadata {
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

export interface CreateWhatsappTemplate_whatsappTemplateCreate_whatsappTemplate {
  __typename: "WhatsappTemplateType";
  /**
   * The ID of the object.
   */
  id: string;
  /**
   * Whether the templte is enabled.
   */
  isEnabled: boolean;
  templateContent:string;
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (CreateWhatsappTemplate_whatsappTemplateCreate_template_metadata | null)[];
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (CreateWhatsappTemplate_whatsappTemplateCreate_template_privateMetadata | null)[];
  templateType: TemplateWhatsappType | null;
  name?: string;
}

export interface CreateWhatsappTemplate_whatsappTemplateCreate_errors {
  __typename: "WhatsappTemplateError";
  /**
   * The error code.
   */
  code: WhatsappTemplateCode;
  /**
   * The error message.
   */
  message: string | null;
  /**
   * Name of a field that caused the error. A value of `null` indicates that the
   * error isn't associated with a particular field.
   */
  field: string | null;
}

export interface CreateWhatsappTemplate_whatsappTemplateCreate {
  __typename: "WhatsappTemplateCreate";
  whatsappTemplate: CreateWhatsappTemplate_whatsappTemplateCreate_whatsappTemplate | null;
  errors: CreateWhatsappTemplate_whatsappTemplateCreate_errors[];
}

export interface CreateWhatsappTemplate {
  /**
   * Creates a new template.
   */
  whatsappTemplateCreate: CreateWhatsappTemplate_whatsappTemplateCreate | null;
}

export interface CreateWhatsappTemplateVariables {
  input: WhatsappTemplateInput;
}
