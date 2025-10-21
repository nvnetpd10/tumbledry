import { stringify as stringifyQs } from "qs";
import urlJoin from "url-join";

import {
  ActiveTab,
  BulkAction,
  Dialog,
  Filters,
  Pagination,
  SingleAction,
  Sort,
  TabActionDialog
} from "../types";

export const memberSection = "/members/";

export const memberListPath = memberSection;
export enum CustomerListUrlFiltersEnum {
  joinedFrom = "joinedFrom",
  joinedTo = "joinedTo",
  moneySpentFrom = "moneySpentFrom",
  moneySpentTo = "moneySpentTo",
  numberOfOrdersFrom = "numberOfOrdersFrom",
  numberOfOrdersTo = "numberOfOrdersTo",
  tags = "tags",
  query = "query"
}
export type CustomerListUrlFilters = Filters<CustomerListUrlFiltersEnum>;
export type CustomerListUrlDialog = "remove" | "export" | TabActionDialog;
export enum CustomerListUrlSortField {
  name = "name",
  email = "email",
  phone = "phone",
  orders = "orders"
}
export type CustomerListUrlSort = Sort<CustomerListUrlSortField>;
export type CustomerListUrlQueryParams = ActiveTab &
  BulkAction &
  CustomerListUrlFilters &
  CustomerListUrlSort &
  Dialog<CustomerListUrlDialog> &
  Pagination;
export const memberListUrl = (params?: CustomerListUrlQueryParams) =>
  memberListPath + "?" + stringifyQs(params);

export const memberPath = (id: string) => urlJoin(memberSection, id);
export type CustomerUrlDialog = "remove" | "addWallet" | "deductWallet";
export type CustomerUrlQueryParams = Dialog<CustomerUrlDialog> & Pagination;
export const customerUrl = (id: string, params?: CustomerUrlQueryParams) =>
  memberPath(encodeURIComponent(id)) + "?" + stringifyQs(params);

export const memberAddPath = urlJoin(memberSection, "add");
export const memberAddUrl = memberAddPath;

export const customerAddressesPath = (id: string) =>
  urlJoin(memberPath(id), "addresses");
export type CustomerAddressesUrlDialog = "add" | "edit" | "remove";
export type CustomerAddressesUrlQueryParams = Dialog<
  CustomerAddressesUrlDialog
> &
  SingleAction;
export const customerAddressesUrl = (
  id: string,
  params?: CustomerAddressesUrlQueryParams
) => customerAddressesPath(encodeURIComponent(id)) + "?" + stringifyQs(params);
