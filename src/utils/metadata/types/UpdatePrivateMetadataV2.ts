/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { MetadataInputV2, MetadataErrorCode } from "./../../../types/globalTypes";

// ====================================================
// GraphQL mutation operation: UpdatePrivateMetadataV2
// ====================================================

export interface UpdatePrivateMetadataV2_updatePrivateMetadataV2_errors {
  __typename: "MetadataError";
  /**
   * The error code.
   */
  code: MetadataErrorCode;
  /**
   * Name of a field that caused the error. A value of `null` indicates that the
   * error isn't associated with a particular field.
   */
  field: string | null;
}

export interface UpdatePrivateMetadataV2_updatePrivateMetadataV2 {
  __typename: "UpdatePrivateMetadataV2";
  errors: UpdatePrivateMetadataV2_updatePrivateMetadataV2_errors[];
}

export interface UpdatePrivateMetadataV2_deletePrivateMetadataV2_errors {
  __typename: "MetadataError";
  /**
   * The error code.
   */
  code: MetadataErrorCode;
  /**
   * Name of a field that caused the error. A value of `null` indicates that the
   * error isn't associated with a particular field.
   */
  field: string | null;
}

export interface UpdatePrivateMetadataV2_deletePrivateMetadataV2_item_metadata {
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

export interface UpdatePrivateMetadataV2_deletePrivateMetadataV2_item_privateMetadata {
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

export interface UpdatePrivateMetadataV2_deletePrivateMetadataV2_item {
  __typename: "ClientHolidayType" | "ClientSettingsType" | "ServiceUnitsType" | "SupportedUnitsType" | "CheckoutAddOnLinesType" | "AddOnsType" | "OrderAddOnLinesType" | "ServiceUnitsStoreType" | "ValidTopUpServiceType" | "GarmentCategoryType" | "GarmentType" | "GarmentLogsType" | "OrderConfigurationType" | "TaxConfigurationType" | "HolidayType" | "RunnerAttendanceType" | "RunnerLocationType" | "CashLedgerType" | "RegionalManagerType" | "CmsBlockType" | "CmsStoreType" | "CmsContentType" | "DropOffType" | "DropOffAdditionalNotesType" | "PickUpType" | "FrequencyType" | "SlotScheduledType" | "AdditionalNotesType" | "BlogType" | "SmsTemplateType" | "WhatsappTemplateType" | "EmailTemplateType" | "ShopMetaType" | "SectionType";
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (UpdatePrivateMetadataV2_deletePrivateMetadataV2_item_metadata | null)[];
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (UpdatePrivateMetadataV2_deletePrivateMetadataV2_item_privateMetadata | null)[];
  /**
   * The ID of the object.
   */
  id: string;
}

export interface UpdatePrivateMetadataV2_deletePrivateMetadataV2 {
  __typename: "DeletePrivateMetadataV2";
  errors: UpdatePrivateMetadataV2_deletePrivateMetadataV2_errors[];
  item: UpdatePrivateMetadataV2_deletePrivateMetadataV2_item | null;
}

export interface UpdatePrivateMetadataV2 {
  /**
   * Updates private metadata of an object.
   */
  updatePrivateMetadataV2: UpdatePrivateMetadataV2_updatePrivateMetadataV2 | null;
  /**
   * Delete object's private metadata.
   */
  deletePrivateMetadataV2: UpdatePrivateMetadataV2_deletePrivateMetadataV2 | null;
}

export interface UpdatePrivateMetadataV2Variables {
  id: string;
  input: MetadataInputV2[];
  keysToDelete: string[];
}
