/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: whatsappTemplateDelete
// ====================================================

export interface whatsappTemplateDelete_whatsappTemplateDelete_whatsappTemplate_client {
  __typename: "Client";
  clientName: string | null;
}

export interface whatsappTemplateDelete_whatsappTemplateDelete_whatsappTemplate {
  __typename: "WhatsappTemplateType";
  /**
   * The ID of the object.
   */
  id: string;
  client: whatsappTemplateDelete_whatsappTemplateDelete_whatsappTemplate_client | null;
  createdAt: any;
  isEnabled: boolean;
}

export interface whatsappTemplateDelete_whatsappTemplateDelete_whatsappTemplateErrors {
  __typename: "WhatsappTemplateError";
  /**
   * The error message.
   */
  message: string | null;
}

export interface whatsappTemplateDelete_whatsappTemplateDelete {
  __typename: "WhatsappTemplateDelete";
  /**
   * An Whatsapp Template instance
   */
  whatsappTemplate: whatsappTemplateDelete_whatsappTemplateDelete_whatsappTemplate | null;
  whatsappTemplateErrors: whatsappTemplateDelete_whatsappTemplateDelete_whatsappTemplateErrors[];
}

export interface whatsappTemplateDelete {
  /**
   * Delete a template instance
   */
  whatsappTemplateDelete: whatsappTemplateDelete_whatsappTemplateDelete | null;
}

export interface whatsappTemplateDeleteVariables {
  id: string;
}
