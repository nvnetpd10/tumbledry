import {
  ActiveTab,
  BulkAction,
  Dialog,
  Filters,
  Pagination,
  Sort,
  TabActionDialog
} from "@saleor/types";
import { stringifyQs } from "@saleor/utils/urls";
import urljoin from "url-join";

export type SubscriptionsListUrlDialog = "cancel" | TabActionDialog;
export type SubscriptionsListUrlFilters = Filters<
  SubscriptionsListUrlFiltersEnum
>;

export enum SubscriptionsListUrlSortField {
  product = "product",
  type = "type",
  quantity = "quantity",
  start = "start",
  end = "end"
}
export type SubscriptionsListUrlSort = Sort<SubscriptionsListUrlSortField>;
export type SubscriptionsListUrlQueryParams = BulkAction &
  Dialog<SubscriptionsListUrlDialog> &
  SubscriptionsListUrlFilters &
  SubscriptionsListUrlSort &
  Pagination &
  ActiveTab;

const subscriptionsSectionPath = "/subscriptions";
export const subscriptionsListingPath = subscriptionsSectionPath;
export enum SubscriptionsListUrlFiltersEnum {
  STATUS = "status"
}

export const subscriptionsListUrl = (
  params?: SubscriptionsListUrlQueryParams
): string => {
  const subscriptionsList = subscriptionsListingPath;
  if (params === undefined) {
    return subscriptionsList;
  } else {
    return urljoin(subscriptionsList, "?" + stringifyQs(params));
  }
};
