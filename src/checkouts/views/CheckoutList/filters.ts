import {
  CheckoutFilterKeys,
  CheckoutListFilterOpts
} from "@saleor/checkouts/components/CheckoutListPage";
import { CheckoutListQueryVariables } from "@saleor/checkouts/types/CheckoutListQuery";
import {
  CheckoutListUrlFilters,
  CheckoutListUrlFiltersEnum,
  CheckoutListUrlQueryParams
} from "@saleor/checkouts/urls";
import { IFilterElement } from "@saleor/components/Filter";
import { PaginationState } from "@saleor/hooks/usePaginator";
import { maybe } from "@saleor/misc";
import {
  createFilterTabUtils,
  createFilterUtils,
  getMinMaxQueryParam,
  getSingleValueQueryParam
} from "@saleor/utils/filters";
import { toNumber } from "lodash";

// export function getFilterVariables(
//   params: CheckoutListUrlFilters
// ): OrderFilterInput {
//   return {
//     created: getGteLteVariables({
//       gte: params.createdFrom,
//       lte: params.createdTo
//     }),
//     customer: params.customer,
//     search: params.query,
//     status: maybe(() =>
//       params.status.map(status => findInEnum(status, OrderStatusFilter))
//     )
//   };
// }

export function getFilterVariables(
  paginationState: PaginationState,
  params: CheckoutListUrlQueryParams
): CheckoutListQueryVariables {
  const obj: CheckoutListQueryVariables = { ...paginationState };
  if (params.email) {
    obj.email = params.email;
  }
  if (params.phone) {
    obj.phone = params.phone;
  }
  if (params.createdTo) {
    const endDate = new Date(params.createdTo);
    endDate.setDate(endDate.getDate() + 1);
    obj.end = new Date(endDate);
  }
  if (params.createdFrom) {
    obj.start = new Date(params.createdFrom);
  }
  if (params.orderId) {
    obj.paymentsToken = params.orderId;
  }
  if (params.quantityGte) {
    obj.quantityGte = toNumber(params.quantityGte);
  }

  return obj;
}

export function getFilterQueryParam(
  filter: IFilterElement<CheckoutFilterKeys>
): CheckoutListUrlFilters {
  const { name } = filter;

  switch (name) {
    case CheckoutFilterKeys.created:
      return getMinMaxQueryParam(
        filter,
        CheckoutListUrlFiltersEnum.createdFrom,
        CheckoutListUrlFiltersEnum.createdTo
      );

    case CheckoutFilterKeys.email:
      return getSingleValueQueryParam(filter, CheckoutListUrlFiltersEnum.email);

    case CheckoutFilterKeys.phone:
      return getSingleValueQueryParam(filter, CheckoutListUrlFiltersEnum.phone);

    case CheckoutFilterKeys.quantityGte:
      return getSingleValueQueryParam(
        filter,
        CheckoutListUrlFiltersEnum.quantityGte
      );

    case CheckoutFilterKeys.orderId:
      return getSingleValueQueryParam(
        filter,
        CheckoutListUrlFiltersEnum.orderId
      );
  }
}

export function getFilterOpts(
  params: CheckoutListUrlFilters
): CheckoutListFilterOpts {
  return {
    created: {
      active: maybe(
        () =>
          [params.createdFrom, params.createdTo].some(
            field => field !== undefined
          ),
        false
      ),
      value: {
        max: maybe(() => params.createdTo, ""),
        min: maybe(() => params.createdFrom, "")
      }
    },
    email: {
      active: !!maybe(() => params.email),
      value: params.email
    },
    orderId: {
      active: !!maybe(() => params.orderId),
      value: params.orderId
    },
    phone: {
      active: !!maybe(() => params.phone),
      value: params.phone
    },
    quantityGte: {
      active: !!maybe(() => params.quantityGte),
      value: params.quantityGte
    }
  };
}

export const CHECKOUT_FILTERS_KEY = "checkoutFilters";

export const {
  deleteFilterTab,
  getFilterTabs,
  saveFilterTab
} = createFilterTabUtils<CheckoutListUrlFilters>(CHECKOUT_FILTERS_KEY);

export const { areFiltersApplied, getActiveFilters } = createFilterUtils<
  CheckoutListUrlQueryParams,
  CheckoutListUrlFilters
>({
  ...CheckoutListUrlFiltersEnum
});
