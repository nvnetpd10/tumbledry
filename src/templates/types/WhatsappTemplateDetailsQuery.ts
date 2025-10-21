/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: WhatsappTemplateDetailsQuery
// ====================================================

export interface WhatsappTemplateDetailsQuery_whatsappTemplate_metadata {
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

export interface WhatsappTemplateDetailsQuery_whatsappTemplate_privateMetadata {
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

export interface WhatsappTemplateDetailsQuery_whatsappTemplate_updatedBy {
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

export interface WhatsappTemplateDetailsQuery_whatsappTemplate {
  __typename: "WhatsappTemplateType";
  /**
   * The ID of the object.
   */
  id: string;
  isEnabled: boolean;
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (WhatsappTemplateDetailsQuery_whatsappTemplate_metadata | null)[];
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (WhatsappTemplateDetailsQuery_whatsappTemplate_privateMetadata | null)[];
  templateContent: string | null;
  templateType: string;
  createdAt: any;
  updatedAt: any;
  previousTemplate: string | null;
  updatedBy: WhatsappTemplateDetailsQuery_whatsappTemplate_updatedBy | null;
  name: string | null;
  /**
   * whatsapp type enum list
   */
  whatsappTypeList: (string | null)[] | null;
}

export interface WhatsappTemplateDetailsQuery {
  /**
   * Look up a whatsapp Template by ID.
   */
  whatsappTemplate: WhatsappTemplateDetailsQuery_whatsappTemplate | null;
}

export interface WhatsappTemplateDetailsQueryVariables {
  id?: string | null;
}
