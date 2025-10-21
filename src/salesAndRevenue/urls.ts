import { stringify as stringifyQs } from "qs";
import {
  ActiveTab,
  Dialog,
  Pagination,
  SingleAction,
  TabActionDialog
} from "../types";

export const salesSection = "/sales/";

export const salesListPath = salesSection;
export type PluginListUrlDialog = TabActionDialog;

export type SalesAndRevenueListUrlQueryParams = ActiveTab &
  Dialog<PluginListUrlDialog> &
  Pagination &
  SingleAction;

export const salesDetailsUrl = (params?: SalesAndRevenueListUrlQueryParams) =>
  salesListPath + "?" + stringifyQs(params);
