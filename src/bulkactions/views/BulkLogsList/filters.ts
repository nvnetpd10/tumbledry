import { IFilterElement } from "@saleor/components/Filter";
import { maybe } from "@saleor/misc";
import {
  createFilterTabUtils,
  createFilterUtils,
  getSingleValueQueryParam
} from "@saleor/utils/filters";

import { BulkLogsFilterInput } from "../../../types/globalTypes";
import {
  getGteLteVariables,
  getMinMaxQueryParam
} from "../../../utils/filters";
import {
  BulkLogsFilterKeys,
  BulkLogsListFilterOpts
} from "../../components/BulkLogsListPage/filters";
import {
  BulkLogsListUrlFilters,
  BulkLogsListUrlFiltersEnum,
  BulkLogsListUrlQueryParams
} from "../../urls";

export const BULK_LOGS_FILTERS_KEY = "bulkLogsFilters";

export function getFilterVariables(
  params: BulkLogsListUrlFilters
): BulkLogsFilterInput {
  return {
    created: getGteLteVariables({
      gte: params?.createdFrom,
      lte: params?.createdTo
    }),
    apiName: params?.apiName,
    search: params.query,
    actionPerformed: params?.actionPerformed,
    userEmail: params?.userEmail
  };
}

export function getFilterQueryParam(
  filter: IFilterElement<BulkLogsFilterKeys>,
  params: BulkLogsListUrlFilters
): BulkLogsListUrlFilters {
  const { name } = filter;

  switch (name) {
    case BulkLogsFilterKeys.created:
      return getMinMaxQueryParam(
        filter,
        BulkLogsListUrlFiltersEnum.createdFrom,
        BulkLogsListUrlFiltersEnum.createdTo
      );
    case BulkLogsFilterKeys.userEmail:
      return getSingleValueQueryParam(
        filter,
        BulkLogsListUrlFiltersEnum.userEmail
      );
    case BulkLogsFilterKeys.apiName:
      return getSingleValueQueryParam(
        filter,
        BulkLogsListUrlFiltersEnum.apiName
      );
    case BulkLogsFilterKeys.actionPerformed:
      return getSingleValueQueryParam(
        filter,
        BulkLogsListUrlFiltersEnum.actionPerformed
      );
  }
}

export function getFilterOpts(
  params: BulkLogsListUrlFilters
): BulkLogsListFilterOpts {
  return {
    apiName: {
      active: !!maybe(() => params?.apiName),
      value: params?.apiName
    },
    userEmail: {
      active: !!maybe(() => params?.userEmail),
      value: params?.userEmail
    },
    created: {
      active: maybe(
        () =>
          [params?.createdFrom, params?.createdTo].some(
            field => field !== undefined
          ),
        false
      ),
      value: {
        max: maybe(() => params?.createdTo, ""),
        min: maybe(() => params?.createdFrom, "")
      }
    },
    actionPerformed: {
      active: !!maybe(() => params?.actionPerformed),
      value: params?.actionPerformed
    }
  };
}

export const {
  deleteFilterTab,
  getFilterTabs,
  saveFilterTab
} = createFilterTabUtils<BulkLogsListUrlFilters>(BULK_LOGS_FILTERS_KEY);

export const { areFiltersApplied, getActiveFilters } = createFilterUtils<
  BulkLogsListUrlQueryParams,
  BulkLogsListUrlFilters
>({
  ...BulkLogsListUrlFiltersEnum
});
