/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL fragment: EmailTemplateDetailsFragment
// ====================================================

export interface EmailTemplateDetailsFragment_metadata {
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

export interface EmailTemplateDetailsFragment_privateMetadata {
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

export interface EmailTemplateDetailsFragment_updatedBy {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface EmailTemplateDetailsFragment {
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
  metadata: (EmailTemplateDetailsFragment_metadata | null)[];
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (EmailTemplateDetailsFragment_privateMetadata | null)[];
  htmlBody: string;
  text: string | null;
  sender: string;
  cc: string | null;
  mailType: string;
  name: string | null;
  createdAt: any;
  updatedAt: any;
  previousTemplate: string | null;
  updatedBy: EmailTemplateDetailsFragment_updatedBy | null;
  /**
   * Mail type enum list
   */
  mailTypeList: (string | null)[] | null;
}
