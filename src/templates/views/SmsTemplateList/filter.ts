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
import { SmsTemplateListFilterKeys, SmsTemplateListFilterOpts, SmsTemplateListStatus } from "../../components/SmsTemplateListPage/filters";
import { WhatsappTemplateListUrlFilters,WhatsappTemplateListUrlFiltersEnum,WhatsappTemplateListUrlFiltersWithMultipleValuesEnum,
WhatsappTemplateListUrlQueryParams} from "../../urls";

export function getFilterOpts(
  params: WhatsappTemplateListUrlFilters
): SmsTemplateListFilterOpts {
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
      value: maybe(() => findValueInEnum(params.isEnabled, SmsTemplateListStatus))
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
          ? params.isEnabled === SmsTemplateListStatus.ENABLED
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
    filter: IFilterElement<SmsTemplateListFilterKeys>
  ): WhatsappTemplateListUrlFilters {
    const { name } = filter;
  
    switch (name) {
      case SmsTemplateListFilterKeys.created:
        return getMinMaxQueryParam(
          filter,
          WhatsappTemplateListUrlFiltersEnum.createdFrom,
          WhatsappTemplateListUrlFiltersEnum.createdTo
        );
      case SmsTemplateListFilterKeys.templateType:
        return getMultipleEnumValueQueryParam(
          filter,
          WhatsappTemplateListUrlFiltersWithMultipleValuesEnum.templateType,
          TemplateWhatsappTypeFilter
        );
      case SmsTemplateListFilterKeys.isEnabled:
        return getSingleEnumValueQueryParam(
          filter,
          WhatsappTemplateListUrlFiltersEnum.isEnabled,
          SmsTemplateListStatus
        );
    }
  }
  export const WHATSAPP_TEMPLATE_LIST_FILTERS_KEY = "whatsapptemplateListFilters";  
  export const {
    deleteFilterTab,
    getFilterTabs,
    saveFilterTab
  } = createFilterTabUtils<WhatsappTemplateListUrlFilters>(WHATSAPP_TEMPLATE_LIST_FILTERS_KEY);
  