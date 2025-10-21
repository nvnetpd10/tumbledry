import {
  ActiveTab,
  BulkAction,
  Dialog,
  Filters,
  Pagination,
  SingleAction,
  TabActionDialog
} from "@saleor/types";
import { stringify as stringifyQs } from "qs";
import urlJoin from "url-join";
import { FiltersWithMultipleValues, Sort } from "../types";

const archiveSectionUrl = "/archives/";
export const archiveListPath = archiveSectionUrl;

export enum ArchiveListUrlFiltersEnum {
  customer = "customer",
  createdFrom = "createdFrom",
  createdTo = "createdTo",
  query = "query"
}

export enum ArchiveListUrlFiltersWithMultipleValuesEnum {
  status = "status"
}

export type ArchiveListUrlFilters = Filters<ArchiveListUrlFiltersEnum> &
  FiltersWithMultipleValues<ArchiveListUrlFiltersWithMultipleValuesEnum>;

export type ArchiveListUrlDialog = "cancel" | TabActionDialog;

export enum ArchiveListUrlSortField {
  number = "number",
  customer = "customer",
  date = "date",
  fulfillment = "status",
  total = "total"
}

export type ArchiveListUrlSort = Sort<ArchiveListUrlSortField>;

export type ArchiveListUrlQueryParams = BulkAction &
  Dialog<ArchiveListUrlDialog> &
  ArchiveListUrlFilters &
  ArchiveListUrlSort &
  Pagination &
  ActiveTab;

export const archiveListUrl = (params?: ArchiveListUrlQueryParams): string => {
  const archiveList = archiveListPath;
  if (params === undefined) {
    return archiveList;
  } else {
    return urlJoin(archiveList, "?" + stringifyQs(params));
  }
};
export const archivePath = (id: string) => urlJoin(archiveSectionUrl + id);

export type ArchiveUrlDialog = "archive-order";

export type ArchiveUrlQueryParams = Dialog<ArchiveUrlDialog> & SingleAction;

export const archiveUrl = (id: string, params?: ArchiveUrlQueryParams) =>
  archivePath(encodeURIComponent(id)) + "?" + stringifyQs(params);

export type ArchiveFilters = Filters<ArchiveListUrlFiltersEnum>;

export type ArchiveDialog = "cancel" | TabActionDialog;

export type ArchiveQueryParams = BulkAction &
  Dialog<ArchiveDialog> &
  ArchiveFilters &
  Pagination &
  ActiveTab;
