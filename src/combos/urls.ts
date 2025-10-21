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

// 1

const comboSectionUrl = "/combos";

export const comboListPath = comboSectionUrl;

export enum ComboListUrlFiltersEnum {
  status = "status",
  query = "query"
}
export type ComboListUrlFilters = Filters<ComboListUrlFiltersEnum>;

export type ComboListUrlDialog =
  | "publish"
  | "unpublish"
  | "remove"
  | TabActionDialog;

export type ComboListUrlQueryParams = ActiveTab &
  BulkAction &
  ComboListUrlFilters &
  Dialog<ComboListUrlDialog> &
  Pagination;

// 2

export const comboListUrl = (params?: ComboListUrlQueryParams) =>
  comboSectionUrl + "?" + stringifyQs(params);

export type ComboUrlDialog =
  | "remove"
  | "removeImage"
  | "assign"
  | "unassign"
  | "mainAssign";

export type ComboUrlQueryParams = BulkAction &
  Pagination &
  Dialog<ComboUrlDialog>;

export const comboPath = (id: string) => urlJoin(comboSectionUrl, id);

export const comboUrl = (id: string, params?: ComboUrlQueryParams) =>
  comboPath(encodeURIComponent(id)) + "?" + stringifyQs(params);

// 3

export const comboAddPath = urlJoin(comboSectionUrl, "add");
// export const comboAddUrl = comboAddPath;

export const comboAddUrl = (params?: ComboUrlQueryParams) =>
  comboAddPath + "?" + stringifyQs(params);
