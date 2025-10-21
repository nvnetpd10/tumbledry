import { IFilterElement } from "@saleor/components/Filter";
import {
  // VoucherFilterKeys,
  VoucherListFilterOpts
} from "@saleor/discounts/components/VoucherListPage";
import { findValueInEnum, joinDateTime, maybe } from "@saleor/misc";
import {
  DiscountStatusEnum,
  VoucherDiscountType,
  VoucherFilterInput
} from "@saleor/types/globalTypes";

import {
  createFilterTabUtils,
  createFilterUtils,
  dedupeFilter,
  getGteLteVariables,
  getMinMaxQueryParam,
  getMultipleEnumValueQueryParam,
  getSingleEnumValueQueryParam
} from "../../../utils/filters";
import {
  VoucherFilterKeys,
  VoucherListStatus
} from "../../components/VoucherListPage/filters";
import {
  VoucherListUrlFilters,
  VoucherListUrlFiltersEnum,
  VoucherListUrlFiltersWithMultipleValues,
  VoucherListUrlQueryParams
} from "../../urls";

export const VOUCHER_FILTERS_KEY = "voucherFilters";

export function getFilterOpts(
  params: VoucherListUrlFilters
): VoucherListFilterOpts {
  return {
    // saleType: {
    //   active: !!maybe(() => params.type),
    //   value: maybe(
    //     () =>
    //       dedupeFilter(
    //         params.type.map(type => findValueInEnum(type, VoucherDiscountType))
    //       ),
    //     []
    //   )
    // },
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
    couponCode: {
      active: maybe(() => params.couponCode !== undefined, false),
      value: maybe(() => findValueInEnum(params.couponCode, VoucherListStatus))
    },
    started: {
      active: maybe(
        () =>
          [params.startedFrom, params.startedTo].some(
            field => field !== undefined
          ),
        false
      ),
      value: {
        max: maybe(() => params.startedTo, ""),
        min: maybe(() => params.startedFrom, "")
      }
    },
    expired: {
      active: maybe(
        () =>
          [params.expiredFrom, params.expiredTo].some(
            field => field !== undefined
          ),
        false
      ),
      value: {
        max: maybe(() => params.expiredTo, ""),
        min: maybe(() => params.expiredFrom, "")
      }
    },
    status: {
      active: !!maybe(() => params.status),
      value: maybe(
        () =>
          params.status &&
          dedupeFilter(
            params.status.map(status =>
              findValueInEnum(status, DiscountStatusEnum)
            )
          ),
        []
      )
    }
    // timesUsed: {
    //   active: maybe(
    //     () =>
    //       [params.timesUsedFrom, params.timesUsedTo].some(
    //         field => field !== undefined
    //       ),
    //     false
    //   ),
    //   value: {
    //     max: maybe(() => params.timesUsedTo, ""),
    //     min: maybe(() => params.timesUsedFrom, "")
    //   }
    // }
  };
}

export function getFilterVariables(
  params: VoucherListUrlFilters
): VoucherFilterInput {
  const started = {
    gte: joinDateTime(params.startedFrom),
    lte: joinDateTime(params.startedTo)
  };
  const expired = {
    gte: joinDateTime(params.expiredFrom),
    lte: joinDateTime(params.expiredTo)
  };
  return {
    // discountType:
    //   params.type &&
    //   params.type.map(type => findValueInEnum(type, VoucherDiscountType)),
    isDefault:
      params.couponCode !== undefined
        ? params.couponCode === VoucherListStatus.WITH_COUPON_CODE
        : null,
    created: getGteLteVariables({
      gte: params?.createdFrom,
      lte: params?.createdTo
    }),
    searchVector: params.query,
    startDate_Gte: started.gte,
    startDate_Lte: started.lte,
    endDate_Gte: expired.gte,
    endDate_Lte: expired.lte,
    // started: getGteLteVariables({
    //   gte: joinDateTime(params.startedFrom),
    //   lte: joinDateTime(params.startedTo)
    // })
    status:
      params.status &&
      params.status.map(status => findValueInEnum(status, DiscountStatusEnum))
    // timesUsed: getGteLteVariables({
    //   gte: parseInt(params.timesUsedFrom, 0),
    //   lte: parseInt(params.timesUsedTo, 0)
    // })
  };
}

export function getFilterQueryParam(
  filter: IFilterElement<VoucherFilterKeys>
): VoucherListUrlFilters {
  const { name } = filter;

  switch (name) {
    case VoucherFilterKeys.couponCode:
      return getSingleEnumValueQueryParam(
        filter,
        VoucherListUrlFiltersEnum.couponCode,
        VoucherListStatus
      );

    case VoucherFilterKeys.created:
      return getMinMaxQueryParam(
        filter,
        VoucherListUrlFiltersEnum.createdFrom,
        VoucherListUrlFiltersEnum.createdTo
      );

    case VoucherFilterKeys.saleType:
      return getMultipleEnumValueQueryParam(
        filter,
        VoucherListUrlFiltersWithMultipleValues.type,
        VoucherDiscountType
      );

    case VoucherFilterKeys.started:
      return getMinMaxQueryParam(
        filter,
        VoucherListUrlFiltersEnum.startedFrom,
        VoucherListUrlFiltersEnum.startedTo
      );

    case VoucherFilterKeys.expired:
      return getMinMaxQueryParam(
        filter,
        VoucherListUrlFiltersEnum.expiredFrom,
        VoucherListUrlFiltersEnum.expiredTo
      );

    case VoucherFilterKeys.timesUsed:
      return getMinMaxQueryParam(
        filter,
        VoucherListUrlFiltersEnum.timesUsedFrom,
        VoucherListUrlFiltersEnum.timesUsedTo
      );

    case VoucherFilterKeys.status:
      return getMultipleEnumValueQueryParam(
        filter,
        VoucherListUrlFiltersWithMultipleValues.status,
        DiscountStatusEnum
      );
  }
}

export const {
  deleteFilterTab,
  getFilterTabs,
  saveFilterTab
} = createFilterTabUtils<VoucherListUrlFilters>(VOUCHER_FILTERS_KEY);

export const { areFiltersApplied, getActiveFilters } = createFilterUtils<
  VoucherListUrlQueryParams,
  VoucherListUrlFilters
>({
  ...VoucherListUrlFiltersEnum,
  ...VoucherListUrlFiltersWithMultipleValues
});
