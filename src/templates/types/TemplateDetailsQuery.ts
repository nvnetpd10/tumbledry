/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: TemplateDetailsQuery
// ====================================================

export interface TemplateDetailsQuery_emailTemplate_metadata {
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

export interface TemplateDetailsQuery_emailTemplate_privateMetadata {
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

export interface TemplateDetailsQuery_emailTemplate_updatedBy {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface TemplateDetailsQuery_emailTemplate_client {
  __typename: "Client";
  /**
   * The ID of the object.
   */
  id: string;
}

export interface TemplateDetailsQuery_emailTemplate {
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
  metadata: (TemplateDetailsQuery_emailTemplate_metadata | null)[];
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (TemplateDetailsQuery_emailTemplate_privateMetadata | null)[];
  htmlBody: string;
  text: string | null;
  sender: string;
  cc: string | null;
  mailType: string;
  name: string | null;
  createdAt: any;
  updatedAt: any;
  previousTemplate: string | null;
  updatedBy: TemplateDetailsQuery_emailTemplate_updatedBy | null;
  /**
   * Mail type enum list
   */
  mailTypeList: (string | null)[] | null;
  client: TemplateDetailsQuery_emailTemplate_client | null;
}

export interface TemplateDetailsQuery {
  /**
   * Look up a Email Template by ID.
   */
  emailTemplate: TemplateDetailsQuery_emailTemplate | null;
}

export interface TemplateDetailsQueryVariables {
  id?: string | null;
}
