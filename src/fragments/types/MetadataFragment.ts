/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL fragment: MetadataFragment
// ====================================================

export interface MetadataFragment_metadata {
  __typename: "MetadataItem";
  /**
   * Key of a metadata item.
   */
  key: string;
  /**
   * Value of a metadata item.
   */
  value: string;
}

export interface MetadataFragment_privateMetadata {
  __typename: "MetadataItem";
  /**
   * Key of a metadata item.
   */
  key: string;
  /**
   * Value of a metadata item.
   */
  value: string;
}

export interface MetadataFragment {
  __typename: "Client" | "Category" | "Product" | "ProductType" | "Attribute" | "ProductVariant" | "DigitalContent" | "Collection" | "Order" | "User" | "Checkout" | "CheckoutType" | "PaymentMethodType" | "FarziWalletPointsRedemptionVoucher" | "Fulfillment" | "Invoice" | "FeedType" | "PeriodicTaskType" | "IntervalScheduleType" | "CrontabScheduleType" | "ArchiveOrderType" | "Page" | "ShipmentType" | "ShipmentItemType" | "ServiceAccount" | "App" | "PluginMetaType";
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (MetadataFragment_metadata | null)[];
  /**
   * List of private metadata items.Requires proper staff permissions to access.
   */
  privateMetadata: (MetadataFragment_privateMetadata | null)[];
}
