/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { WhatsappTemplateInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: WhatsappTemplateUpdate
// ====================================================

export interface WhatsappTemplateUpdate_whatsappTemplateUpdate_whatsappTemplate_client {
  __typename: "Client";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface WhatsappTemplateUpdate_whatsappTemplateUpdate_whatsappTemplate {
  __typename: "WhatsappTemplateType";
  client: WhatsappTemplateUpdate_whatsappTemplateUpdate_whatsappTemplate_client | null;
  /**
   * The ID of the object.
   */
  id: string;
  isEnabled: boolean;
  templateContent: string | null;
}

export interface WhatsappTemplateUpdate_whatsappTemplateUpdate_whatsappTemplateErrors {
  __typename: "WhatsappTemplateError";
  /**
   * The error message.
   */
  message: string | null;
}

export interface WhatsappTemplateUpdate_whatsappTemplateUpdate {
  __typename: "WhatsappTemplateUpdate";
  /**
   * An whatsapp Template instance
   */
  whatsappTemplate: WhatsappTemplateUpdate_whatsappTemplateUpdate_whatsappTemplate | null;
  whatsappTemplateErrors: WhatsappTemplateUpdate_whatsappTemplateUpdate_whatsappTemplateErrors[];
}

export interface WhatsappTemplateUpdate {
  /**
   * Update an whatsapp template instance
   */
  whatsappTemplateUpdate: WhatsappTemplateUpdate_whatsappTemplateUpdate | null;
}

export interface WhatsappTemplateUpdateVariables {
  client: string;
  id: string;
  input?: WhatsappTemplateInput | null;
}
