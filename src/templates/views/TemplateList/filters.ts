import { IFilterElement } from "@saleor/components/Filter";
import { maybe } from "@saleor/misc";
import {
  createFilterTabUtils,
  createFilterUtils,
  getSingleValueQueryParam
} from "@saleor/utils/filters";
import { findInEnum, findValueInEnum } from "../../../misc";

import {
  EmailTemplateFilterInput,
  TemplateMailTypeFilter
} from "../../../types/globalTypes";
import {
  dedupeFilter,
  getGteLteVariables,
  getMinMaxQueryParam,
  getMultipleEnumValueQueryParam,
  getSingleEnumValueQueryParam
} from "../../../utils/filters";
import {
  TemplateListFilterKeys,
  TemplateListFilterOpts,
  TemplateListStatus
} from "../../components/TemplateListPage/filters";
import {
  TemplateListUrlFilters,
  TemplateListUrlFiltersEnum,
  TemplateListUrlFiltersWithMultipleValuesEnum,
  TemplateListUrlQueryParams
} from "../../urls";

export function getFilterOpts(
  params: TemplateListUrlFilters
): TemplateListFilterOpts {
  const mailTypeParam = params.mailType
    ? Array.isArray(params.mailType)
      ? params.mailType.map(mailType =>
          findInEnum(mailType, TemplateMailTypeFilter)
        )
      : [params.mailType]
    : undefined;
  return {
    sender: {
      active: !!maybe(() => params.sender),
      value: params.sender
    },
    subject: {
      active: !!maybe(() => params.subject),
      value: params.subject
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
    mailType: {
      active: maybe(() => params.mailType !== undefined, false),
      value: maybe(() => mailTypeParam && dedupeFilter(mailTypeParam), [])
    },
    isEnabled: {
      active: maybe(() => params.isEnabled !== undefined, false),
      value: maybe(() => findValueInEnum(params.isEnabled, TemplateListStatus))
    }
  };
}

export function getFilterVariables(
  params: TemplateListUrlFilters
): EmailTemplateFilterInput {
  const mailTypeParam = params.mailType
    ? Array.isArray(params.mailType)
      ? params.mailType.map(mailType =>
          findInEnum(mailType, TemplateMailTypeFilter)
        )
      : [params.mailType]
    : undefined;
  return {
    search: params.query,
    sender: params.sender,
    subject: params.subject,
    mailType: mailTypeParam,
    created: getGteLteVariables({
      gte: params?.createdFrom,
      lte: params?.createdTo
    }),
    isEnabled:
      params.isEnabled !== undefined
        ? params.isEnabled === TemplateListStatus.ENABLED
        : null
  };
}

export function getFilterQueryParam(
  filter: IFilterElement<TemplateListFilterKeys>
): TemplateListUrlFilters {
  const { name } = filter;

  switch (name) {
    case TemplateListFilterKeys?.sender:
      return getSingleValueQueryParam(
        filter,
        TemplateListUrlFiltersEnum?.sender
      );
    case TemplateListFilterKeys.created:
      return getMinMaxQueryParam(
        filter,
        TemplateListUrlFiltersEnum.createdFrom,
        TemplateListUrlFiltersEnum.createdTo
      );
    case TemplateListFilterKeys?.subject:
      return getSingleValueQueryParam(
        filter,
        TemplateListUrlFiltersEnum?.subject
      );
    case TemplateListFilterKeys.mailType:
      return getMultipleEnumValueQueryParam(
        filter,
        TemplateListUrlFiltersWithMultipleValuesEnum.mailType,
        TemplateMailTypeFilter
      );
    case TemplateListFilterKeys.isEnabled:
      return getSingleEnumValueQueryParam(
        filter,
        TemplateListUrlFiltersEnum.isEnabled,
        TemplateListStatus
      );
  }
}

export const TEMPLATE_LIST_FILTERS_KEY = "templateListFilters";

export const {
  deleteFilterTab,
  getFilterTabs,
  saveFilterTab
} = createFilterTabUtils<TemplateListUrlFilters>(TEMPLATE_LIST_FILTERS_KEY);

export const { areFiltersApplied, getActiveFilters } = createFilterUtils<
  TemplateListUrlQueryParams,
  TemplateListUrlFilters
>({
  ...TemplateListUrlFiltersEnum,
  ...TemplateListUrlFiltersWithMultipleValuesEnum
});
