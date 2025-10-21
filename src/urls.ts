import urlJoin from "url-join";
import { stringifyQs } from "./utils/urls";
import { Dialog } from "./types";
// import {
//   ActiveTab,
//   BulkAction,
//   Dialog,
//   Pagination,
//   Sort,
//   TabActionDialog
// } from "../types";
// import { stringifyQs } from "../utils/urls";

const HomeUrl = "";

// export const periodicTaskAddPath = urlJoin(periodicTaskSection, "add");
// export const periodicTaskAddUrl = periodicTaskAddPath;

// export const periodicTaskListPath = periodicTaskSection;
// export type PeriodicTaskListUrlDialog =
//   | "publish"
//   | "unpublish"
//   | "delete"
//   | "export"
//   | "syncInventory"
//   | TabActionDialog;

export enum PeriodicTaskListUrlSortField {
  shop = "shop",
  createdDate = "createdDate",
  updatedDate = "updatedDate"
}
// export type PeriodicTaskListUrlSort = Sort<PeriodicTaskListUrlSortField>;
// export interface PeriodicTaskListUrlQueryParams
//   extends BulkAction,
//     Dialog<PeriodicTaskListUrlDialog>,
//     // TemplateListUrlFilters,
//     PeriodicTaskListUrlSort,
//     Pagination,
//     ActiveTab {
//   attributeId?: string;
// }
// export const periodicTaskListUrl = (
//   params?: PeriodicTaskListUrlQueryParams
// ): string => periodicTaskListPath + "?" + stringifyQs(params);

export const HomePath = (id: string) =>
  urlJoin(HomeUrl + id);
export type HomeUrlDialog = "edit-logo";
// export type HomeUrlDialogUrlQueryParams = BulkAction &
//   Dialog<HomeUrlDialog>;
export type HomeUrlDialogUrlQueryParams =
  Dialog<HomeUrlDialog>;
export const HomePageUrl = (
  id: string,
  params?: HomeUrlDialogUrlQueryParams
) => HomePath(encodeURIComponent(id)) + "?" + stringifyQs(params);
