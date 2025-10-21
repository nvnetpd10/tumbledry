import {
  ActiveTab,
  BulkAction,
  Dialog,
  Filters,
  Pagination,
  TabActionDialog
} from "@saleor/types";
import { stringify as stringifyQs } from "qs";
import urlJoin from "url-join";

import { FiltersWithMultipleValues, Sort } from "../types";

const exportSectionUrl = "/exports/";
// const checkoutDetailsSectionUrl = "/checkouts/[:token]";
export const exportListPath = exportSectionUrl;

export enum ExportListUrlFiltersEnum {
  user = "user",
  createdAtFrom = "createdAtFrom",
  createdAtTo = "createdAtTo",
  updatedAtFrom = "updatedAtFrom",
  updatedAtTo = "updatedAtTo",
  app = "app"
  // query = "query"
}

export enum ExportListUrlFiltersWithMultipleValuesEnum {
  status = "status"
}

export type ExportListUrlFilters = Filters<ExportListUrlFiltersEnum> &
  FiltersWithMultipleValues<ExportListUrlFiltersWithMultipleValuesEnum>;

export type ExportListUrlDialog = "cancel" | TabActionDialog;

export enum ExportListUrlSortField {
  status = "status",
  createdAt = "createdAt",
  updatedAt = "updatedAt"
}

export type ExportListUrlSort = Sort<ExportListUrlSortField>;

export type ExportListUrlQueryParams = BulkAction &
  Dialog<ExportListUrlDialog> &
  ExportListUrlFilters &
  ExportListUrlSort &
  Pagination &
  ActiveTab;

export const exportListUrl = (params?: ExportListUrlQueryParams): string => {
  const exportList = exportListPath;
  if (params === undefined) {
    return exportList;
  } else {
    return urlJoin(exportList, "?" + stringifyQs(params));
  }
};
// export const exportPath = (id: string) => urlJoin(exportSectionUrl + id);

// export type ExportUrlDialog = "archive-order";

// export type ExportUrlQueryParams = Dialog<ExportUrlDialog> & SingleAction;

// export const exportUrl = (id: string, params?: ExportUrlQueryParams) =>
//   exportPath(encodeURIComponent(id)) + "?" + stringifyQs(params);

export type ExportFilters = Filters<ExportListUrlFiltersEnum>;

export type ExportDialog = "cancel" | TabActionDialog;

export type ExportQueryParams = BulkAction &
  Dialog<ExportDialog> &
  ExportFilters &
  Pagination &
  ActiveTab;
