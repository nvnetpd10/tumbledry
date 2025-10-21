/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

import { ArchiveOrderStatus } from "./../../types/globalTypes";

// ====================================================
// GraphQL query operation: ArchiveDetailsQuery
// ====================================================

export interface ArchiveDetailsQuery_archiveOrder_metadata {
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

export interface ArchiveDetailsQuery_archiveOrder_user {
  __typename: "User";
  /**
   * The ID of the object.
   */
  id: string;
  lastLogin: any | null;
  email: string;
  firstName: string;
  lastName: string;
  isStaff: boolean;
  isActive: boolean;
  dateJoined: any;
  /**
   * The phone number of the user.
   */
  phone: string | null;
}

export interface ArchiveDetailsQuery_archiveOrder_lines {
  __typename: "ArchiveOrderLine";
  productName: string;
  quantity: number;
  productImage: string | null;
  productSku: string;
  unitPriceNetAmount: number;
  unitPriceGrossAmount: number;
}

export interface ArchiveDetailsQuery_archiveOrder_billingAddress_country {
  __typename: "CountryDisplay";
  /**
   * Country code.
   */
  code: string;
  /**
   * Country name.
   */
  country: string;
}

export interface ArchiveDetailsQuery_archiveOrder_billingAddress {
  __typename: "Address";
  city: string;
  cityArea: string;
  companyName: string;
  /**
   * Shop's default country.
   */
  country: ArchiveDetailsQuery_archiveOrder_billingAddress_country;
  countryArea: string;
  firstName: string;
  /**
   * The ID of the object.
   */
  id: string;
  lastName: string;
  phone: string | null;
  postalCode: string;
  streetAddress1: string;
  streetAddress2: string;
}

export interface ArchiveDetailsQuery_archiveOrder_shippingAddress_country {
  __typename: "CountryDisplay";
  /**
   * Country code.
   */
  code: string;
  /**
   * Country name.
   */
  country: string;
}

export interface ArchiveDetailsQuery_archiveOrder_shippingAddress {
  __typename: "Address";
  city: string;
  cityArea: string;
  companyName: string;
  /**
   * Shop's default country.
   */
  country: ArchiveDetailsQuery_archiveOrder_shippingAddress_country;
  countryArea: string;
  firstName: string;
  /**
   * The ID of the object.
   */
  id: string;
  lastName: string;
  phone: string | null;
  postalCode: string;
  streetAddress1: string;
  streetAddress2: string;
}

export interface ArchiveDetailsQuery_archiveOrder {
  __typename: "ArchiveOrderType";
  foreignOrderId: string;
  /**
   * List of public metadata items. Can be accessed without permissions.
   */
  metadata: (ArchiveDetailsQuery_archiveOrder_metadata | null)[];
  /**
   * The ID of the object.
   */
  id: string;
  created: any;
  placedOn: any | null;
  userEmail: string;
  user: ArchiveDetailsQuery_archiveOrder_user | null;
  status: ArchiveOrderStatus;
  /**
   * List of archive order lines.
   */
  lines: (ArchiveDetailsQuery_archiveOrder_lines | null)[];
  billingAddress: ArchiveDetailsQuery_archiveOrder_billingAddress | null;
  shippingAddress: ArchiveDetailsQuery_archiveOrder_shippingAddress | null;
  totalNetAmount: number;
  totalGrossAmount: number;
  discountAmount: number;
  currency: string;
  languageCode: string;
  note: string;
}

export interface ArchiveDetailsQuery {
  archiveOrder: ArchiveDetailsQuery_archiveOrder | null;
}

export interface ArchiveDetailsQueryVariables {
  id: string;
}
