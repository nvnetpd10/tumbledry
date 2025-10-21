/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL fragment: WhatsappTemplateDetailsFragment
// ====================================================

export interface WhatsappTemplateDetailsFragment_metadata {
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

export interface WhatsappTemplateDetailsFragment_privateMetadata {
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

export interface WhatsappTemplateDetailsFragment_updatedBy {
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

export interface WhatsappTemplateDetailsFragment {
  __typename: "WhatsappTemplateType";
  /**
   * The ID of the object.
   */
  id: string;
  isEnabled: boolean;
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (WhatsappTemplateDetailsFragment_metadata | null)[];
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (WhatsappTemplateDetailsFragment_privateMetadata | null)[];
  templateContent: string | null;
  templateType: string;
  createdAt: any;
  updatedAt: any;
  previousTemplate: string | null;
  updatedBy: WhatsappTemplateDetailsFragment_updatedBy | null;
  name: string | null;
  /**
   * whatsapp type enum list
   */
  whatsappTypeList: (string | null)[] | null;
}
