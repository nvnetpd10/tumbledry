import { findInEnum, findValueInEnum, maybe } from "@saleor/misc";
import {
  ArchiveFilterKeys,
  ArchiveListFilterOpts
} from "@saleor/archiveOrders/components/ArchiveListPage/filters";

import { IFilterElement } from "../../../components/Filter";
import {
  OrderFilterInput,
  OrderStatusFilter
} from "../../../types/globalTypes";
import {
  createFilterTabUtils,
  createFilterUtils,
  dedupeFilter,
  getGteLteVariables,
  getMinMaxQueryParam,
  getMultipleEnumValueQueryParam,
  getSingleValueQueryParam
} from "../../../utils/filters";
import {
  ArchiveListUrlFilters,
  ArchiveListUrlFiltersEnum,
  ArchiveListUrlFiltersWithMultipleValuesEnum,
  ArchiveListUrlQueryParams
} from "../../urls";

export const ARCHIVE_FILTERS_KEY = "archiveFilters";

export function getFilterOpts(
  params: ArchiveListUrlFilters
): ArchiveListFilterOpts {
  return {
    created: {
      active: maybe(
        () =>
          [params.createdFrom, params.createdTo].some(
            field => field !== undefined
          ),
        false
      ),
      value: {
        max: maybe(() => params.createdTo, ""),
        min: maybe(() => params.createdFrom, "")
      }
    },
    customer: {
      active: !!maybe(() => params.customer),
      value: params.customer
    },
    status: {
      active: maybe(() => params.status !== undefined, false),
      value: maybe(
        () =>
          dedupeFilter(
            params.status.map(status =>
              findValueInEnum(status, OrderStatusFilter)
            )
          ),
        []
      )
    }
  };
}

export function getFilterVariables(
  params: ArchiveListUrlFilters
): OrderFilterInput {
  return {
    created: getGteLteVariables({
      gte: params.createdFrom,
      lte: params.createdTo
    }),
    customer: params.customer,
    search: params.query,
    status: maybe(() =>
      params.status.map(status => findInEnum(status, OrderStatusFilter))
    )
  };
}

export function getFilterQueryParam(
  filter: IFilterElement<ArchiveFilterKeys>
): ArchiveListUrlFilters {
  const { name } = filter;

  switch (name) {
    case ArchiveFilterKeys.created:
      return getMinMaxQueryParam(
        filter,
        ArchiveListUrlFiltersEnum.createdFrom,
        ArchiveListUrlFiltersEnum.createdTo
      );

    case ArchiveFilterKeys.status:
      return getMultipleEnumValueQueryParam(
        filter,
        ArchiveListUrlFiltersWithMultipleValuesEnum.status,
        OrderStatusFilter
      );

    case ArchiveFilterKeys.customer:
      return getSingleValueQueryParam(
        filter,
        ArchiveListUrlFiltersEnum.customer
      );
  }
}

export const {
  deleteFilterTab,
  getFilterTabs,
  saveFilterTab
} = createFilterTabUtils<ArchiveListUrlFilters>(ARCHIVE_FILTERS_KEY);

export const { areFiltersApplied, getActiveFilters } = createFilterUtils<
  ArchiveListUrlQueryParams,
  ArchiveListUrlFilters
>({
  ...ArchiveListUrlFiltersEnum,
  ...ArchiveListUrlFiltersWithMultipleValuesEnum
});
