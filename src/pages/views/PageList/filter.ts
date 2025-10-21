import { PageFilterInput } from "@saleor/types/globalTypes";

import {
  createFilterTabUtils,
  createFilterUtils
} from "../../../utils/filters";
import {
  PageListUrlFilters,
  PageListUrlFiltersEnum,
  PageListUrlQueryParams
} from "../../urls";

export const PAGE_FILTERS_KEY = "pageFilters";

export function getFilterVariables(
  params: PageListUrlFilters
): PageFilterInput {
  return {
    search: params.query
  };
}

export const {
  deleteFilterTab,
  getFilterTabs,
  saveFilterTab
} = createFilterTabUtils<PageListUrlFilters>(PAGE_FILTERS_KEY);

export const { areFiltersApplied, getActiveFilters } = createFilterUtils<
  PageListUrlQueryParams,
  PageListUrlFilters
>(PageListUrlFiltersEnum);
