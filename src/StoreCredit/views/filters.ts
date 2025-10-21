import { IFilterElement } from "@saleor/components/Filter";

import { maybe } from "@saleor/misc";
import { StoreCreditFilterInput } from "@saleor/types/globalTypes";

// import {
//   createFilterTabUtils,
//   createFilterUtils,
//   getGteLteVariables,
//   getMinMaxQueryParam,
//   getSingleValueQueryParam
// } from "../../../utils/filters";
import { StoreCreditListUrlFilters, StoreCreditListUrlFiltersEnum, StoreCreditListUrlQueryParams, StoreCreditUrlQueryParams } from "../urls";
import { getGteLteVariables, getMinMaxQueryParam, getSingleValueQueryParam, createFilterTabUtils, createFilterUtils } from "../../utils/filters";
import { WalletLogfilterInput } from "../../types/globalTypes";
import { StoreCreditFilterKeys, StoreCreditListFilterOpts } from "../component/StoreCreditPage/filters";
// import {
//   StoreCreditListUrlFilters,
//   StoreCreditListUrlFiltersEnum,
//   StoreCreditListUrlQueryParams
// } from "../../urls";

export const STORECREDIT_FILTERS_KEY = "storecreditFilters";

export function getFilterOpts(
  params: StoreCreditListUrlFilters
): StoreCreditListFilterOpts {
  return {
    joined: {
      active: maybe(
        () =>
          [params.joinedFrom, params.joinedTo].some(
            field => field !== undefined
          ),
        false
      ),
      value: {
        max: maybe(() => params.joinedTo, ""),
        min: maybe(() => params.joinedFrom, "")
      }
    },
    // moneySpent: {
    //   active: maybe(
    //     () =>
    //       [params.moneySpentFrom, params.moneySpentTo].some(
    //         field => field !== undefined
    //       ),
    //     false
    //   ),
    //   value: {
    //     max: maybe(() => params.moneySpentTo, ""),
    //     min: maybe(() => params.moneySpentFrom, "")
    //   }
    // },
    // numberOfOrders: {
    //   active: maybe(
    //     () =>
    //       [params.numberOfOrdersFrom, params.numberOfOrdersTo].some(
    //         field => field !== undefined
    //       ),
    //     false
    //   ),
    //   value: {
    //     max: maybe(() => params.numberOfOrdersTo, ""),
    //     min: maybe(() => params.numberOfOrdersFrom, "")
    //   }
    // },
    // tags: {
    //   active: !!maybe(() => params.tags),
    //   value: params.tags
    // }
    source: {
      active: !!maybe(() => params.source),
      value: params.source
    },
    reason: {
      active: !!maybe(() => params.reason),
      value: params.reason
    }
  };
}

export function getFilterVariables(
  params: StoreCreditListUrlFilters
): WalletLogfilterInput {
  return {
    dateJoined: getGteLteVariables({
      gte: params.joinedFrom,
      lte: params.joinedTo
    }),
    // moneySpent: getGteLteVariables({
    //   gte: parseInt(params.moneySpentFrom, 0),
    //   lte: parseInt(params.moneySpentTo, 0)
    // }),
    // numberOfOrders: getGteLteVariables({
    //   gte: parseInt(params.numberOfOrdersFrom, 0),
    //   lte: parseInt(params.numberOfOrdersTo, 0)
    // }),
    // tags: params?.tags
    //   ? {
    //       tagsList: [params?.tags],
    //       filterType: "AND"
    //     }
    //   : null,
    source: params?.source ? params.source : null,
    reason: params?.reason ? params.reason : null,
    customerSearch: params.query
  };
}

export function getFilterQueryParam(
  filter: IFilterElement<StoreCreditFilterKeys>
): StoreCreditListUrlFilters {
  const { name } = filter;

  switch (name) {
    case StoreCreditFilterKeys.joined:
      return getMinMaxQueryParam(
        filter,
        StoreCreditListUrlFiltersEnum.joinedFrom,
        StoreCreditListUrlFiltersEnum.joinedTo
      );

    // case StoreCreditFilterKeys.moneySpent:
    //   return getMinMaxQueryParam(
    //     filter,
    //     StoreCreditListUrlFiltersEnum.moneySpentFrom,
    //     StoreCreditListUrlFiltersEnum.moneySpentTo
    //   );

    // case StoreCreditFilterKeys.numberOfOrders:
    //   return getMinMaxQueryParam(
    //     filter,
    //     StoreCreditListUrlFiltersEnum.numberOfOrdersFrom,
    //     StoreCreditListUrlFiltersEnum.numberOfOrdersTo
    //   );

    // case StoreCreditFilterKeys.tags:
    //   return getSingleValueQueryParam(filter, StoreCreditListUrlFiltersEnum.tags);

    case StoreCreditFilterKeys.reason:
      return getSingleValueQueryParam(filter, StoreCreditListUrlFiltersEnum.reason);

    case StoreCreditFilterKeys.source:
      return getSingleValueQueryParam(filter,StoreCreditListUrlFiltersEnum.source);
  }
}

export const {
  deleteFilterTab,
  getFilterTabs,
  saveFilterTab
} = createFilterTabUtils<StoreCreditListUrlFilters>(STORECREDIT_FILTERS_KEY);

export const { areFiltersApplied, getActiveFilters } = createFilterUtils<
  StoreCreditUrlQueryParams,
  StoreCreditListUrlFilters
>(StoreCreditListUrlFiltersEnum);
