import { stringifyQs } from "@saleor/utils/urls";
import urlJoin from "url-join";
import {
  ActiveTab,
  BulkAction,
  Pagination,
  Sort,
  Filters,
  TabActionDialog,
  Dialog
} from "../types";

const adminLogSection = "/adminlogs/";
export const adminLogPath = adminLogSection;

export enum AdminLogListUrlFiltersEnum {
  query = "query"
}
export type AdminLogListUrlFilters = Filters<AdminLogListUrlFiltersEnum>;

export enum AdminLogListUrlSortField {
  apiName = "name",
  actionPerformed = "actionPerformed",
  userName = "userName",
  userEmail = "userEmail",
  date = "date",
  description = "description"
}
export type AdminLogListUrlSort = Sort<AdminLogListUrlSortField>;
export type AdminLogListUrlDialog = "delete" | TabActionDialog;

export interface AdminLogListUrlQueryParams
  extends BulkAction,
    Dialog<AdminLogListUrlDialog>,
    AdminLogListUrlFilters,
    AdminLogListUrlSort,
    Pagination,
    ActiveTab {
  attributeId?: string;
}

export const adminLogUrl = (params?: AdminLogListUrlQueryParams): string => {
  const adminLog = adminLogPath;
  return urlJoin(adminLog, "?" + stringifyQs(params));
};

export const adminLogDetailsPath = (id: string) =>
  urlJoin(adminLogSection + id);

export type AdminLogDetailsUrlDialog = TabActionDialog;

export type AdminLogDetailsUrlQueryParams = BulkAction &
  Dialog<AdminLogDetailsUrlDialog>;

export const periodicTaskUrl = (
  id: string,
  params?: AdminLogDetailsUrlQueryParams
) => adminLogDetailsPath(encodeURIComponent(id)) + "?" + stringifyQs(params);
