/* eslint-disable sort-keys */
  import { IFilterElement } from "@saleor/components/Filter";
import {
    createFilterTabUtils,
    createFilterUtils,
    getSingleValueQueryParam
  } from "@saleor/utils/filters";

import { findInEnum, findValueInEnum, maybe } from "../../../misc";
import { TemplateWhatsappTypeFilter, WhatsappTemplateFilterInput } from "../../../types/globalTypes";
import { dedupeFilter, getGteLteVariables, getMinMaxQueryParam, getMultipleEnumValueQueryParam, getSingleEnumValueQueryParam } from "../../../utils/filters";
import { WhatsappTemplateListFilterKeys, WhatsappTemplateListFilterOpts, WhatsappTemplateListStatus } from "../../components/WhatsappTemplateListPage/filters";
import { WhatsappTemplateListUrlFilters,WhatsappTemplateListUrlFiltersEnum,WhatsappTemplateListUrlFiltersWithMultipleValuesEnum,
WhatsappTemplateListUrlQueryParams} from "../../urls";

export function getFilterOpts(
  params: WhatsappTemplateListUrlFilters
): WhatsappTemplateListFilterOpts {
  const templateTypeParam = params.templateType
      ? Array.isArray(params.templateType)
        ? params.templateType.map(templateType =>
            findInEnum(templateType, TemplateWhatsappTypeFilter)
          )
        : [params.templateType]
      : undefined;
  return {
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
    templateType: {
      active: maybe(() => params.templateType !== undefined, false),
      value: maybe(() => templateTypeParam && dedupeFilter(templateTypeParam), [])
    },
    isEnabled: {
      active: maybe(() => params.isEnabled !== undefined, false),
      value: maybe(() => findValueInEnum(params.isEnabled, WhatsappTemplateListStatus))
    }
  };
}




export function getFilterVariables(
    params: WhatsappTemplateListUrlFilters
  ): WhatsappTemplateFilterInput {
    const templateTypeParam = params.templateType
      ? Array.isArray(params.templateType)
        ? params.templateType.map(templateType =>
            findInEnum(templateType, TemplateWhatsappTypeFilter)
          )
        : [params.templateType]
      : undefined;
    return {
      search: params.query,
      templateType: templateTypeParam,
      created: getGteLteVariables({
        gte: params?.createdFrom,
        lte: params?.createdTo
      }),
      isEnabled:
        params.isEnabled !== undefined
          ? params.isEnabled === WhatsappTemplateListStatus.ENABLED
          : null
    };
  }

export const { areFiltersApplied, getActiveFilters } = createFilterUtils<
WhatsappTemplateListUrlQueryParams,
WhatsappTemplateListUrlFilters
>({
  ...WhatsappTemplateListUrlFiltersEnum,
  ...WhatsappTemplateListUrlFiltersWithMultipleValuesEnum
});

export function getFilterQueryParam(
    filter: IFilterElement<WhatsappTemplateListFilterKeys>
  ): WhatsappTemplateListUrlFilters {
    const { name } = filter;
  
    switch (name) {
      case WhatsappTemplateListFilterKeys.created:
        return getMinMaxQueryParam(
          filter,
          WhatsappTemplateListUrlFiltersEnum.createdFrom,
          WhatsappTemplateListUrlFiltersEnum.createdTo
        );
      case WhatsappTemplateListFilterKeys.templateType:
        return getMultipleEnumValueQueryParam(
          filter,
          WhatsappTemplateListUrlFiltersWithMultipleValuesEnum.templateType,
          TemplateWhatsappTypeFilter
        );
      case WhatsappTemplateListFilterKeys.isEnabled:
        return getSingleEnumValueQueryParam(
          filter,
          WhatsappTemplateListUrlFiltersEnum.isEnabled,
          WhatsappTemplateListStatus
        );
    }
  }
  export const WHATSAPP_TEMPLATE_LIST_FILTERS_KEY = "whatsapptemplateListFilters";  
  export const {
    deleteFilterTab,
    getFilterTabs,
    saveFilterTab
  } = createFilterTabUtils<WhatsappTemplateListUrlFilters>(WHATSAPP_TEMPLATE_LIST_FILTERS_KEY);
  