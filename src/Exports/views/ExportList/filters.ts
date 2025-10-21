import {
  ExportFilterKeys,
  ExportListFilterOpts
} from "@saleor/Exports/components/ExportListPage/filters";
import { findInEnum, findValueInEnum, maybe } from "@saleor/misc";

import { IFilterElement } from "../../../components/Filter";
import { joinDateTime } from "../../../misc";

import {
  ExportFileFilterInput,
  JobStatusEnum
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
  ExportListUrlFilters,
  ExportListUrlFiltersEnum,
  ExportListUrlFiltersWithMultipleValuesEnum,
  ExportListUrlQueryParams
} from "../../urls";

export const EXPORT_FILTERS_KEY = "exportFilters";

export function getFilterOpts(
  params: ExportListUrlFilters
): ExportListFilterOpts {
  return {
    createdAt: {
      active: maybe(
        () =>
          [params.createdAtFrom, params.createdAtTo].some(
            field => field !== undefined
          ),
        false
      ),
      value: {
        max: maybe(() => params.createdAtTo, ""),
        min: maybe(() => params.createdAtFrom, "")
      }
    },
    updatedAt: {
      active: maybe(
        () =>
          [params.updatedAtFrom, params.updatedAtTo].some(
            field => field !== undefined
          ),
        false
      ),
      value: {
        max: maybe(() => params.updatedAtTo, ""),
        min: maybe(() => params.updatedAtFrom, "")
      }
    },
    user: {
      active: !!maybe(() => params.user),
      value: params.user
    },
    app: {
      active: !!maybe(() => params.app),
      value: params.app
    },
    status: {
      active: maybe(() => params.status !== undefined, false),
      value: maybe(
        () =>
          dedupeFilter(
            params.status.map(status => findValueInEnum(status, JobStatusEnum))
          ),
        []
      )
    }
  };
}

export function getFilterVariables(
  params: ExportListUrlFilters
): ExportFileFilterInput {
  return {
    createdAt: getGteLteVariables({
      gte: joinDateTime(params.createdAtFrom),
      lte: joinDateTime(params.createdAtTo)
    }),
    updatedAt: getGteLteVariables({
      gte: joinDateTime(params.updatedAtFrom),
      lte: joinDateTime(params.updatedAtTo)
    }),
    user: params.user,
    app: params.app,
    status: maybe(() =>
      params.status.map(status => findInEnum(status, JobStatusEnum))
    )
  };
}

export function getFilterQueryParam(
  filter: IFilterElement<ExportFilterKeys>
): ExportListUrlFilters {
  const { name } = filter;

  switch (name) {
    case ExportFilterKeys.createdAt:
      return getMinMaxQueryParam(
        filter,
        ExportListUrlFiltersEnum.createdAtFrom,
        ExportListUrlFiltersEnum.createdAtTo
      );

    case ExportFilterKeys.updatedAt:
      return getMinMaxQueryParam(
        filter,
        ExportListUrlFiltersEnum.updatedAtFrom,
        ExportListUrlFiltersEnum.updatedAtTo
      );

    case ExportFilterKeys.status:
      return getMultipleEnumValueQueryParam(
        filter,
        ExportListUrlFiltersWithMultipleValuesEnum.status,
        JobStatusEnum
      );

    case ExportFilterKeys.user:
      return getSingleValueQueryParam(filter, ExportListUrlFiltersEnum.user);

    case ExportFilterKeys.app:
      return getSingleValueQueryParam(filter, ExportListUrlFiltersEnum.app);
  }
}

export const {
  deleteFilterTab,
  getFilterTabs,
  saveFilterTab
} = createFilterTabUtils<ExportListUrlFilters>(EXPORT_FILTERS_KEY);

export const { areFiltersApplied, getActiveFilters } = createFilterUtils<
  ExportListUrlQueryParams,
  ExportListUrlFilters
>({
  ...ExportListUrlFiltersEnum,
  ...ExportListUrlFiltersWithMultipleValuesEnum
});
