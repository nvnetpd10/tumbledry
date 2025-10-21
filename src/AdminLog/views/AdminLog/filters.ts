import {
  AdminLogListUrlFilters,
  AdminLogListUrlFiltersEnum,
  AdminLogListUrlQueryParams
} from "../../url";
import { AdminLogFilterInput } from "@saleor/types/globalTypes";
import {
  createFilterTabUtils,
  createFilterUtils
} from "../../../utils/filters";

export const AdminLog_FILTERS_KEY = "actionPerformed";

export function getFilterVariables(
  params: AdminLogListUrlFilters
): AdminLogFilterInput {
  return {
    search: params.query
  };
}

export const {
  deleteFilterTab,
  getFilterTabs,
  saveFilterTab
} = createFilterTabUtils<AdminLogListUrlFilters>(AdminLog_FILTERS_KEY);

export const { areFiltersApplied, getActiveFilters } = createFilterUtils<
  AdminLogListUrlQueryParams,
  AdminLogListUrlFilters
>(AdminLogListUrlFiltersEnum);
