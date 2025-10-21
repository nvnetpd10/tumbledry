/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { WhatsappTemplateInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: WhatsappTemplateCreate
// ====================================================

export interface WhatsappTemplateCreate_whatsappTemplateCreate_whatsappTemplate_client {
  __typename: "Client";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface WhatsappTemplateCreate_whatsappTemplateCreate_whatsappTemplate {
  __typename: "WhatsappTemplateType";
  client: WhatsappTemplateCreate_whatsappTemplateCreate_whatsappTemplate_client | null;
  /**
   * The ID of the object.
   */
  id: string;
  isEnabled: boolean;
  templateContent: string | null;
}

export interface WhatsappTemplateCreate_whatsappTemplateCreate_whatsappTemplateErrors {
  __typename: "WhatsappTemplateError";
  /**
   * The error message.
   */
  message: string | null;
}

export interface WhatsappTemplateCreate_whatsappTemplateCreate {
  __typename: "WhatsappTemplateCreate";
  /**
   * An whatsapp Template instance
   */
  whatsappTemplate: WhatsappTemplateCreate_whatsappTemplateCreate_whatsappTemplate | null;
  whatsappTemplateErrors: WhatsappTemplateCreate_whatsappTemplateCreate_whatsappTemplateErrors[];
}

export interface WhatsappTemplateCreate {
  /**
   * Create a new whatsapp template instance
   */
  whatsappTemplateCreate: WhatsappTemplateCreate_whatsappTemplateCreate | null;
}

export interface WhatsappTemplateCreateVariables {
  client?: string | null;
  input?: WhatsappTemplateInput | null;
}
