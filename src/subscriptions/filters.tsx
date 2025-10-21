import { IFilter, IFilterElement } from "@saleor/components/Filter";
import { commonMessages } from "@saleor/intl";
import { findValueInEnum, maybe, orderStatusMessages } from "@saleor/misc";
import { FilterOpts } from "@saleor/types";
import { OrderStatusFilter } from "@saleor/types/globalTypes";
import {
  createFilterTabUtils,
  createFilterUtils,
  dedupeFilter,
  getSingleValueQueryParam
} from "@saleor/utils/filters";
import { createOptionsField } from "@saleor/utils/filters/fields";
import { IntlShape } from "react-intl";

import {
  SubscriptionsListUrlFilters,
  SubscriptionsListUrlFiltersEnum,
  SubscriptionsListUrlQueryParams
} from "./urls";

export const SUBSCRIPTIONS_FILTERS_KEY = "SUBSCRIPTIONS_FILTERS";

export enum SubscriptionsListFilterKeys {
  status = "status"
}

export interface SubscriptionsListFilterOpts {
  status: FilterOpts<OrderStatusFilter[]>;
}

export function createFilterStructure(
  intl: IntlShape,
  opts: SubscriptionsListFilterOpts
): IFilter<SubscriptionsListFilterKeys> {
  return [
    {
      ...createOptionsField(
        SubscriptionsListFilterKeys.status,
        intl.formatMessage(commonMessages.status),
        opts.status.value,
        true,
        [
          {
            label: intl.formatMessage(orderStatusMessages.cancelled),
            value: OrderStatusFilter.CANCELED
          },
          {
            label: intl.formatMessage(orderStatusMessages.fulfilled),
            value: OrderStatusFilter.FULFILLED
          },
          {
            label: intl.formatMessage(orderStatusMessages.partiallyFulfilled),
            value: OrderStatusFilter.PARTIALLY_FULFILLED
          },
          {
            label: intl.formatMessage(orderStatusMessages.unfulfilled),
            value: OrderStatusFilter.UNFULFILLED
          },
          {
            label: intl.formatMessage(orderStatusMessages.readyToCapture),
            value: OrderStatusFilter.READY_TO_CAPTURE
          },
          {
            label: intl.formatMessage(orderStatusMessages.readyToFulfill),
            value: OrderStatusFilter.READY_TO_FULFILL
          }
        ]
      ),
      active: opts.status.active
    }
  ];
}

export const {
  deleteFilterTab,
  getFilterTabs,
  saveFilterTab
} = createFilterTabUtils<SubscriptionsListUrlFilters>(
  SUBSCRIPTIONS_FILTERS_KEY
);

export const { areFiltersApplied, getActiveFilters } = createFilterUtils<
  SubscriptionsListUrlQueryParams,
  SubscriptionsListUrlFilters
>({
  ...SubscriptionsListUrlFiltersEnum
});

export function getFilterOpts(
  params: SubscriptionsListUrlFilters
): SubscriptionsListFilterOpts {
  return {
    status: {
      active: maybe(() => params.status !== undefined, false),
      value: maybe(
        () =>
          dedupeFilter(
            Array.isArray(params.status) &&
              params.status.map(status =>
                findValueInEnum(status, OrderStatusFilter)
              )
          ),
        []
      )
    }
  };
}

export function getFilterQueryParam(
  filter: IFilterElement<SubscriptionsListFilterKeys>
): SubscriptionsListUrlFilters {
  const { name } = filter;

  switch (name) {
    case SubscriptionsListFilterKeys.status:
      return getSingleValueQueryParam(
        filter,
        SubscriptionsListUrlFiltersEnum.STATUS
      );
  }
}
