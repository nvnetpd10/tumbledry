/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL fragment: MetadataFragmentV2
// ====================================================

export interface MetadataFragmentV2_metadata {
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

export interface MetadataFragmentV2_privateMetadata {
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

export interface MetadataFragmentV2 {
  __typename: "ClientHolidayType" | "ClientSettingsType" | "ServiceUnitsType" | "SupportedUnitsType" | "CheckoutAddOnLinesType" | "AddOnsType" | "OrderAddOnLinesType" | "ServiceUnitsStoreType" | "ValidTopUpServiceType" | "GarmentCategoryType" | "GarmentType" | "GarmentLogsType" | "OrderConfigurationType" | "TaxConfigurationType" | "HolidayType" | "RunnerAttendanceType" | "RunnerLocationType" | "CashLedgerType" | "RegionalManagerType" | "CmsBlockType" | "CmsStoreType" | "CmsContentType" | "DropOffType" | "DropOffAdditionalNotesType" | "PickUpType" | "FrequencyType" | "SlotScheduledType" | "AdditionalNotesType" | "BlogType" | "SmsTemplateType" | "WhatsappTemplateType" | "EmailTemplateType" | "ShopMetaType" | "SectionType";
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (MetadataFragmentV2_metadata | null)[];
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (MetadataFragmentV2_privateMetadata | null)[];
}
