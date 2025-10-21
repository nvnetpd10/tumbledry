
// import { StoreCreditListUrlFilters, StoreCreditListUrlSort, StoreCreditListUrlDialog } from "../customers/urls";
import urljoin from "url-join";
import { ActiveTab, BulkAction, Dialog, Filters, Pagination, Sort, TabActionDialog } from "../types";
import { stringify as stringifyQs } from "qs";
  export const storeCreditSectionUrl = "/storecredit";
  export const storeCreditPath = storeCreditSectionUrl;
  
  // export enum ShopMetaUrlFiltersEnum {}
  export type StoreCreditListUrlQueryParams = ActiveTab &
  BulkAction &
  StoreCreditListUrlFilters &
  StoreCreditListUrlSort &
  Dialog<StoreCreditListUrlDialog> &
  Pagination;
  // export type ShopMetaUrlFilters = Filters<ShopMetaUrlFiltersEnum>;
  export const storeCreditListUrl = (params?: StoreCreditListUrlQueryParams) =>
  storeCreditPath + "?" + stringifyQs(params);
  export enum StoreCreditListUrlFiltersEnum {
    joinedFrom = "joinedFrom",
    joinedTo = "joinedTo",
    // moneySpentFrom = "moneySpentFrom",
    // moneySpentTo = "moneySpentTo",
    // numberOfOrdersFrom = "numberOfOrdersFrom",
    // numberOfOrdersTo = "numberOfOrdersTo",
    // tags = "tags",
    source="source",
    reason="reason",
    query = "query"
  }
  export type StoreCreditListUrlFilters = Filters<StoreCreditListUrlFiltersEnum>;
  export enum StoreCreditListUrlSortField {
    name = "name",
    email = "email",
    phone = "phone",
    orders = "orders"
  }
  export type StoreCreditListUrlSort = Sort<StoreCreditListUrlSortField>;
  export type StoreCreditListUrlDialog = "remove" | TabActionDialog;
  export type StoreCreditUrlDialog = "remove" | "addWallet" | "deductWallet";
export type StoreCreditUrlQueryParams = Dialog<StoreCreditUrlDialog> & Pagination & ActiveTab & StoreCreditListUrlFilters;
  // export type StoreCreditUrlQueryParams = BulkAction & Dialog<StoreCreditUrlDialog>;
  // ShopMetaUrlFilters &
  // Pagination &
  // ActiveTab;
  export const storeCreditPath_id = (id: string) => urljoin(storeCreditSectionUrl, id);
  export const storeCreditUrl = (id: string, params?: StoreCreditUrlQueryParams) =>
  storeCreditPath_id(encodeURIComponent(id)) + "?" + stringifyQs(params);
