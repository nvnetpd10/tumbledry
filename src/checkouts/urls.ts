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

const checkoutSectionUrl = "/checkouts";
const checkoutDetailsSectionUrl = "/checkouts/[:token]";
export const checkoutListPath = checkoutSectionUrl;

export const checkoutListUrl = (
  params?: CheckoutListUrlQueryParams
): string => {
  const checkoutList = checkoutListPath;
  if (params === undefined) {
    return checkoutList;
  } else {
    return urlJoin(checkoutList, "?" + stringifyQs(params));
  }
};

export type CheckoutUrlDialog = "create-order";

export type CheckoutUrlQueryParams = Dialog<CheckoutUrlDialog> & SingleAction;

export const checkoutPath = (token: string) =>
  urlJoin(checkoutSectionUrl, token);

export const checkoutUrl = (token: string, params?: CheckoutUrlQueryParams) =>
  checkoutPath(encodeURIComponent(token)) + "?" + stringifyQs(params);

export const checkoutCreateUrl = (params?: CheckoutUrlQueryParams) =>
  checkoutDetailsSectionUrl + "?" + stringifyQs(params);

// yo

export enum CheckoutListUrlFiltersEnum {
  email = "email",
  phone = "phone",
  orderId = "orderId",
  createdFrom = "createdFrom",
  createdTo = "createdTo",
  quantityGte = "quantityGte"
}

export type CheckoutListUrlFilters = Filters<CheckoutListUrlFiltersEnum>;

export type CheckoutListUrlDialog = "cancel" | TabActionDialog;

export type CheckoutListUrlQueryParams = BulkAction &
  Dialog<CheckoutListUrlDialog> &
  CheckoutListUrlFilters &
  Pagination &
  ActiveTab;
