/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { EmailTemplateInput } from "./../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: emailTemplateCreate
// ====================================================

export interface emailTemplateCreate_emailTemplateCreate_emailTemplate_client {
  __typename: "Client";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface emailTemplateCreate_emailTemplateCreate_emailTemplate_updatedBy_addresses {
  __typename: "Address";
  city: string;
}

export interface emailTemplateCreate_emailTemplateCreate_emailTemplate_updatedBy {
  __typename: "User";
  /**
   * List of all user's addresses.
   */
  addresses: (emailTemplateCreate_emailTemplateCreate_emailTemplate_updatedBy_addresses | null)[] | null;
  email: string;
}

export interface emailTemplateCreate_emailTemplateCreate_emailTemplate {
  __typename: "EmailTemplateType";
  /**
   * The ID of the object.
   */
  id: string;
  htmlBody: string;
  subject: string;
  mailType: string;
  isEnabled: boolean;
  sender: string;
  cc: string | null;
  name: string | null;
  client: emailTemplateCreate_emailTemplateCreate_emailTemplate_client | null;
  updatedBy: emailTemplateCreate_emailTemplateCreate_emailTemplate_updatedBy | null;
}

export interface emailTemplateCreate_emailTemplateCreate_emailTemplateErrors {
  __typename: "EmailTemplateError";
  /**
   * The error message.
   */
  message: string | null;
}

export interface emailTemplateCreate_emailTemplateCreate {
  __typename: "EmailTemplateCreate";
  /**
   * An Email Template instance
   */
  emailTemplate: emailTemplateCreate_emailTemplateCreate_emailTemplate | null;
  emailTemplateErrors: emailTemplateCreate_emailTemplateCreate_emailTemplateErrors[];
}

export interface emailTemplateCreate {
  /**
   * Create a new email template instance
   */
  emailTemplateCreate: emailTemplateCreate_emailTemplateCreate | null;
}

export interface emailTemplateCreateVariables {
  client: string;
  input?: EmailTemplateInput | null;
}
