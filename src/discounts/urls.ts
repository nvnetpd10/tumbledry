import { stringify as stringifyQs } from "qs";
import urlJoin from "url-join";

import {
  ActiveTab,
  BulkAction,
  Dialog,
  Filters,
  FiltersWithMultipleValues,
  Pagination,
  Sort,
  TabActionDialog
} from "../types";
import { SaleDetailsPageTab } from "./components/SaleDetailsPage";
import { VoucherDetailsPageTab } from "./components/VoucherDetailsPage";

export const discountSection = "/discounts/";

export const saleSection = urlJoin(discountSection, "sales");
export const saleListPath = saleSection;
export enum SaleListUrlFiltersEnum {
  type = "type",
  startedFrom = "startedFrom",
  startedTo = "startedTo",
  query = "query"
}
export enum SaleListUrlFiltersWithMultipleValues {
  status = "status"
}
export type SaleListUrlFilters = Filters<SaleListUrlFiltersEnum> &
  FiltersWithMultipleValues<SaleListUrlFiltersWithMultipleValues>;
export type SaleListUrlDialog = "remove" | TabActionDialog;
export enum SaleListUrlSortField {
  name = "name",
  endDate = "end-date",
  startDate = "start-date",
  type = "type",
  value = "value"
}
export type SaleListUrlSort = Sort<SaleListUrlSortField>;
export type SaleListUrlQueryParams = ActiveTab &
  BulkAction &
  Dialog<SaleListUrlDialog> &
  Pagination &
  SaleListUrlFilters &
  SaleListUrlSort;
export const saleListUrl = (params?: SaleListUrlQueryParams) =>
  saleListPath + "?" + stringifyQs(params);
export const salePath = (id: string) => urlJoin(saleSection, id);
export type SaleUrlDialog =
  | "assign-category"
  | "assign-collection"
  | "assign-product"
  | "assign-voucher-product"
  | "unassign-category"
  | "unassign-collection"
  | "unassign-product"
  | "remove";
export type SaleUrlQueryParams = Pagination &
  BulkAction &
  Dialog<SaleUrlDialog> &
  ActiveTab<SaleDetailsPageTab>;
export const saleUrl = (id: string, params?: SaleUrlQueryParams) =>
  salePath(encodeURIComponent(id)) + "?" + stringifyQs(params);
export const saleAddPath = urlJoin(saleSection, "add");
export const saleAddUrl = saleAddPath;

export const voucherSection = urlJoin(discountSection, "vouchers");
export const voucherListPath = voucherSection;
export enum VoucherListUrlFiltersEnum {
  startedFrom = "startedFrom",
  startedTo = "startedTo",
  expiredFrom = "expiredFrom",
  expiredTo = "expiredTo",
  createdFrom = "createdFrom",
  createdTo = "createdTo",
  couponCode = "couponCode",
  timesUsedFrom = "timesUsedFrom",
  timesUsedTo = "timesUsedTo",
  query = "query"
}
export enum VoucherListUrlFiltersWithMultipleValues {
  status = "status",
  type = "type"
}
export type VoucherListUrlFilters = Filters<VoucherListUrlFiltersEnum> &
  FiltersWithMultipleValues<VoucherListUrlFiltersWithMultipleValues>;
export type VoucherListUrlDialog = "remove" | TabActionDialog;
export enum VoucherListUrlSortField {
  code = "code",
  endDate = "end-date",
  limit = "limit",
  minSpent = "min-spent",
  startDate = "start-date",
  type = "type",
  value = "value",
  status = "status"
}
export type VoucherListUrlSort = Sort<VoucherListUrlSortField>;
export type VoucherListUrlQueryParams = ActiveTab &
  BulkAction &
  Dialog<VoucherListUrlDialog> &
  Pagination &
  VoucherListUrlFilters &
  VoucherListUrlSort;
export const voucherListUrl = (params?: VoucherListUrlQueryParams) =>
  voucherListPath + "?" + stringifyQs(params);
export const voucherPath = (id: string) => urlJoin(voucherSection, id);
export type VoucherUrlDialog =
  | "assign-category"
  | "assign-collection"
  | "assign-country"
  | "assign-product"
  | "assign-voucher-product"
  | "unassign-category"
  | "unassign-collection"
  | "unassign-product"
  | "unassign-customer"
  | "remove";
export type VoucherUrlQueryParams = Pagination &
  BulkAction &
  Dialog<VoucherUrlDialog> &
  ActiveTab<VoucherDetailsPageTab>;
export const voucherUrl = (id: string, params?: VoucherUrlQueryParams) =>
  voucherPath(encodeURIComponent(id)) + "?" + stringifyQs(params);
export const voucherAddPath = urlJoin(voucherSection, "add");
export const voucherAddUrl = voucherAddPath;

export const giftCardSection = urlJoin(discountSection, "giftCards");
export const giftCardListPath = giftCardSection;
// export enum GiftCardListUrlFiltersEnum {
//   startedFrom = "startedFrom",
//   startedTo = "startedTo",
//   timesUsedFrom = "timesUsedFrom",
//   timesUsedTo = "timesUsedTo",
//   query = "query"
// }
// export enum GiftCardListUrlFiltersWithMultipleValues {
//   status = "status",
//   type = "type"
// }
// export type VoucherListUrlFilters = Filters<VoucherListUrlFiltersEnum> &
//   FiltersWithMultipleValues<VoucherListUrlFiltersWithMultipleValues>;
export type GiftCardListUrlDialog = "remove" | TabActionDialog;

export enum GiftCardListUrlSortField {
  created = "created",
  currentBalance = "currentBalance",
  giftCode = "giftCode",
  product = "product"
}
export type GiftCardListUrlSort = Sort<GiftCardListUrlSortField>;
export type GiftCardListUrlQueryParams = ActiveTab &
  BulkAction &
  GiftCardListUrlSort &
  Dialog<GiftCardListUrlDialog> &
  Pagination;
// GiftCardListUrlFilters &
// GiftCardListUrlSort;
export const giftCardListUrl = (params?: GiftCardListUrlQueryParams) =>
  giftCardListPath + "?" + stringifyQs(params);
export const giftCardPath = (id: string) => urlJoin(giftCardSection, id);
export type GiftCardUrlDialog = "delete";
export type GiftCardUrlQueryParams = Pagination &
  BulkAction &
  Dialog<GiftCardUrlDialog>;
// ActiveTab<GiftCardDetailsPageTab>;
export const giftCardUrl = (id: string, params?: GiftCardUrlQueryParams) =>
  giftCardPath(encodeURIComponent(id)) + "?" + stringifyQs(params);
export const giftCardAddPath = urlJoin(giftCardSection, "add");
export const giftCardAddUrl = giftCardAddPath;
