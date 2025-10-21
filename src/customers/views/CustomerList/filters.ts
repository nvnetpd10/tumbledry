import { IFilterElement } from "@saleor/components/Filter";
import {
  CustomerFilterKeys,
  CustomerListFilterOpts
} from "@saleor/customers/components/CustomerListPage";
import { maybe } from "@saleor/misc";
import { CustomerFilterInput } from "@saleor/types/globalTypes";

import {
  createFilterTabUtils,
  createFilterUtils,
  getGteLteClientVariables,
  getGteLteVariables,
  getMinMaxQueryParam,
  getSingleValueQueryParam
} from "../../../utils/filters";
import {
  CustomerListUrlFilters,
  CustomerListUrlFiltersEnum,
  CustomerListUrlQueryParams
} from "../../urls";


export const CUSTOMER_FILTERS_KEY = "customerFilters";


export function getFilterOpts(
  params: CustomerListUrlFilters
): CustomerListFilterOpts {

  return {
    // externalUserId: {
    //   active: !!maybe(() => params.externalUserId),
    //   value: params.externalUserId
    // },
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
    moneySpent: {
      active: maybe(
        () =>
          [params.moneySpentFrom, params.moneySpentTo].some(
            field => field !== undefined
          ),
        false
      ),
      value: {
        max: maybe(() => params.moneySpentTo, ""),
        min: maybe(() => params.moneySpentFrom, "")
      }
    },
    numberOfOrders: {
      active: maybe(
        () =>
          [params.numberOfOrdersFrom, params.numberOfOrdersTo].some(
            field => field !== undefined
          ),
        false
      ),
      value: {
        max: maybe(() => params.numberOfOrdersTo, ""),
        min: maybe(() => params.numberOfOrdersFrom, "")
      }
    },
    tags: {
      active: !!maybe(() => params.tags),
      value: params.tags
    },
    walletBalance: {
      active: maybe(
        () =>
          [params.walletBalanceFrom, params.walletBalanceTo].some(
            field => field !== undefined
          ),
        false
      ),
      value: {
        max: maybe(() => params.walletBalanceTo, ""),
        min: maybe(() => params.walletBalanceFrom, "")
      }
  },
  numberOfExternalOrders: {
    active: maybe(
      () =>
        [params.numberOfExternalOrdersFrom, params.numberOfExternalOrdersTo].some(
          field => field !== undefined
        ),
      false
    ),
    value: {
      max: maybe(() => params.numberOfExternalOrdersTo, ""),
      min: maybe(() => params.numberOfExternalOrdersFrom, "")
    }
  },
 
  };
}

export function getFilterVariables(
  params: CustomerListUrlFilters,clientId:any
): CustomerFilterInput {


  return {
    dateJoined: getGteLteVariables({
      gte: params.joinedFrom,
      lte: params.joinedTo
    }),
    // externalUserId: params.query,    
    moneySpent: getGteLteVariables({
      gte: parseInt(params.moneySpentFrom, 0),
      lte: parseInt(params.moneySpentTo, 0)
    }),
    numberOfOrders: getGteLteVariables({
      gte: parseInt(params.numberOfOrdersFrom, 0),
      lte: parseInt(params.numberOfOrdersTo, 0)
    }),
    search: params.query,
    tags: params?.tags
      ? {
          tagsList: [params?.tags],
          filterType: "AND"
        }
      : null,
    numberOfExternalOrders: getGteLteClientVariables({
      client:clientId,
      gte: parseInt(params.numberOfExternalOrdersFrom, 0),
      lte: parseInt(params.numberOfExternalOrdersTo, 0)
    }),
    walletBalance: getGteLteClientVariables({
      client:clientId,
      gte: parseInt(params.walletBalanceFrom, 0),
      lte: parseInt(params.walletBalanceTo, 0),
    })
    }
  };


export function getFilterQueryParam(
  filter: IFilterElement<CustomerFilterKeys>
): CustomerListUrlFilters {
  const { name } = filter;

  switch (name) {
    case CustomerFilterKeys.joined:
      return getMinMaxQueryParam(
        filter,
        CustomerListUrlFiltersEnum.joinedFrom,
        CustomerListUrlFiltersEnum.joinedTo
      );

    case CustomerFilterKeys.moneySpent:
      return getMinMaxQueryParam(
        filter,
        CustomerListUrlFiltersEnum.moneySpentFrom,
        CustomerListUrlFiltersEnum.moneySpentTo
      );

    case CustomerFilterKeys.numberOfOrders:
      return getMinMaxQueryParam(
        filter,
        CustomerListUrlFiltersEnum.numberOfOrdersFrom,
        CustomerListUrlFiltersEnum.numberOfOrdersTo
      );

    case CustomerFilterKeys.tags:
      return getSingleValueQueryParam(filter, CustomerListUrlFiltersEnum.tags);
    
    // case CustomerFilterKeys.externalUserId:
    //   return getSingleValueQueryParam(filter, CustomerListUrlFiltersEnum.externalUserId
    //     );
    case CustomerFilterKeys.walletBalance:
      return getMinMaxQueryParam(
        filter,
        CustomerListUrlFiltersEnum.walletBalanceFrom,
        CustomerListUrlFiltersEnum.walletBalanceTo
      );

    case CustomerFilterKeys.numberOfExternalOrders:
    return getMinMaxQueryParam(
      filter,
      CustomerListUrlFiltersEnum.numberOfExternalOrdersFrom,
      CustomerListUrlFiltersEnum.numberOfExternalOrdersTo
    );
  }
}

export const {
  deleteFilterTab,
  getFilterTabs,
  saveFilterTab
} = createFilterTabUtils<CustomerListUrlFilters>(CUSTOMER_FILTERS_KEY);

export const { areFiltersApplied, getActiveFilters } = createFilterUtils<
  CustomerListUrlQueryParams,
  CustomerListUrlFilters
>(CustomerListUrlFiltersEnum);
