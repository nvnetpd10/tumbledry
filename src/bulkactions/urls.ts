import { stringify as stringifyQs } from "qs";
import urlJoin from "url-join";

import {
  ActiveTab,
  BulkAction,
  Dialog,
  Filters,
  Pagination,
  Sort,
  TabActionDialog
} from "../types";

export const actionSectionUrl = "/actions/";

export const actionListPath = actionSectionUrl;
export enum CollectionListUrlFiltersEnum {
  status = "status",
  query = "query"
}
export type CollectionListUrlFilters = Filters<CollectionListUrlFiltersEnum>;
export type CollectionListUrlDialog =
  | "publish"
  | "unpublish"
  | "remove"
  | TabActionDialog;
export enum CollectionListUrlSortField {
  name = "name",
  available = "available",
  productCount = "products"
}
export type CollectionListUrlSort = Sort<CollectionListUrlSortField>;
export type CollectionListUrlQueryParams = ActiveTab &
  BulkAction &
  CollectionListUrlFilters &
  CollectionListUrlSort &
  Dialog<CollectionListUrlDialog> &
  Pagination;
export const bulkActionUrl = (params?: string) =>
  actionSectionUrl + "?" + stringifyQs(params);

export const collectionPath = (id: string) => urlJoin(actionSectionUrl, id);
export type CollectionUrlDialog =
  | "remove"
  | "removeImage"
  | "assign"
  | "unassign";
export type CollectionUrlQueryParams = BulkAction &
  Pagination &
  Dialog<CollectionUrlDialog>;
export const collectionUrl = (id: string, params?: CollectionUrlQueryParams) =>
  collectionPath(encodeURIComponent(id)) + "?" + stringifyQs(params);

export const collectionAddPath = urlJoin(actionSectionUrl, "add");
export const collectionAddUrl = collectionAddPath;

export enum BulkLogsListUrlSortField {
  apiName = "number",
  userEmail = "customer",
  actionPerformed = "actionPerformed",
  description = "description",
  created = "created",
  user = "user"
}

export enum BulkLogsListUrlFiltersEnum {
  apiName = "apiName",
  userEmail = "userEmail",
  actionPerformed = "actionPerformed",
  createdFrom = "createdFrom",
  createdTo = "createdTo",
  query = "query"
}

export type BulkLogsListUrlFilters = Filters<BulkLogsListUrlFiltersEnum>;
export type BulkLogsListUrlSort = Sort<BulkLogsListUrlSortField>;

export type BulkLogsListUrlDialog = "cancel" | TabActionDialog;

export type BulkLogsListUrlQueryParams = BulkAction &
  Dialog<BulkLogsListUrlDialog> &
  BulkLogsListUrlFilters &
  BulkLogsListUrlSort &
  Pagination &
  ActiveTab;

export const bulkLogsListUrl = (
  params?: BulkLogsListUrlQueryParams
): string => {
  const bulkLogsList = actionListPath;
  return urlJoin(bulkLogsList, "?" + stringifyQs(params));
};
