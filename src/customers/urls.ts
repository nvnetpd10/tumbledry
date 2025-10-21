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
import { base64Encode } from "@saleor/misc";

export const customerSection = "/customers/";
export const customerProfile = "/customers/profile";

export const customerListPath = customerSection;
export enum CustomerListUrlFiltersEnum {
  joinedFrom = "joinedFrom",
  joinedTo = "joinedTo",
  moneySpentFrom = "moneySpentFrom",
  moneySpentTo = "moneySpentTo",
  numberOfOrdersFrom = "numberOfOrdersFrom",
  numberOfOrdersTo = "numberOfOrdersTo",
  tags = "tags",
  query = "query",
  walletBalanceFrom = "walletBalanceFrom",
  walletBalanceTo = "walletBalanceTo",
  numberOfExternalOrdersFrom = "numberOfExternalOrdersFrom",
  numberOfExternalOrdersTo = "numberOfExternalOrdersTo"
  // externalUserId="externalUserId"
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
export const customerListUrl = (params?: CustomerListUrlQueryParams) =>
  customerListPath + "?" + stringifyQs(params);

export const customerPath = (id: string) => urlJoin(customerProfile, id);
export const EncodeCustomerId = (id: string) => base64Encode("User:" + id);
export type CustomerUrlDialog =
  | "remove"
  | "addWallet"
  | "deductWallet"
  | "addReferPrefix";
export type CustomerUrlQueryParams = Dialog<CustomerUrlDialog> & Pagination;
export const customerUrl = (id: string, params?: CustomerUrlQueryParams) =>
  customerPath(encodeURIComponent(EncodeCustomerId(id)));

export const customerUrlNew = (id: string, params?: CustomerUrlQueryParams) => customerPath(id);


export const customerAddPath = urlJoin(customerSection, "add");
export const customerAddUrl = (params?: any) =>
  customerAddPath + "?" + stringifyQs(params);

export const customerAddressesPath = (id: string) =>
  urlJoin(customerPath(id), "addresses");
export type CustomerAddressesUrlDialog = "add" | "edit" | "remove";
export type CustomerAddressesUrlQueryParams = Dialog<
  CustomerAddressesUrlDialog
> &
  SingleAction;
export const customerAddressesUrl = (
  id: string,
  params?: CustomerAddressesUrlQueryParams
) => customerAddressesPath(encodeURIComponent(id)) + "?" + stringifyQs(params);
