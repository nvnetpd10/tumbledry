import {
  ComboFilterKeys,
  ComboListFilterOpts
} from "@saleor/combos/components/ComboListPage";
import { IFilterElement } from "@saleor/components/Filter";
import { findValueInEnum, maybe } from "@saleor/misc";
import {
  CollectionFilterInput,
  CollectionPublished
} from "@saleor/types/globalTypes";

import {
  createFilterTabUtils,
  createFilterUtils,
  getSingleEnumValueQueryParam
} from "../../../utils/filters";
import {
  ComboListUrlFilters,
  ComboListUrlFiltersEnum,
  ComboListUrlQueryParams
} from "../../urls";

export const COMBO_FILTERS_KEY = "comboFilters";

export function getFilterOpts(
  params: ComboListUrlFilters
): ComboListFilterOpts {
  return {
    status: {
      active: maybe(() => params.status !== undefined, false),
      value: maybe(() => findValueInEnum(status, CollectionPublished))
    }
  };
}

export function getFilterVariables(
  params: ComboListUrlFilters
): CollectionFilterInput {
  return {
    published: params.status
      ? findValueInEnum(params.status, CollectionPublished)
      : undefined,
    search: params.query
  };
}

export function getFilterQueryParam(
  filter: IFilterElement<ComboFilterKeys>
): ComboListUrlFilters {
  const { name } = filter;

  switch (name) {
    case ComboFilterKeys.status:
      return getSingleEnumValueQueryParam(
        filter,
        ComboListUrlFiltersEnum.status,
        CollectionPublished
      );
  }
}

export const {
  deleteFilterTab,
  getFilterTabs,
  saveFilterTab
} = createFilterTabUtils<ComboListUrlFilters>(COMBO_FILTERS_KEY);

export const { areFiltersApplied, getActiveFilters } = createFilterUtils<
  ComboListUrlQueryParams,
  ComboListUrlFilters
>(ComboListUrlFiltersEnum);
