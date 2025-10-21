import { findValueInEnum, maybe } from "@saleor/misc";
import { ProductListUrlFiltersWithMultipleValues } from "@saleor/products/urls";
import {
  ProductReviewFilterKeys,
  ProductReviewListFilterOpts,
  ProductReviewStatus
} from "@saleor/productsReview/components/ProductListPage/filters";

import { IFilterElement } from "../../../components/Filter";
import { ProductReviewFilterInput } from "../../../types/globalTypes";
import {
  createFilterTabUtils,
  createFilterUtils,
  getGteLteVariables,
  getMinMaxQueryParam,
  getSingleEnumValueQueryParam,
  getSingleValueQueryParam
} from "../../../utils/filters";
import {
  ProductListUrlFilters,
  ProductListUrlFiltersEnum,
  // ProductListUrlFiltersWithMultipleValues,
  ProductListUrlQueryParams
} from "../../urls";

export const PRODUCT_FILTERS_KEY = "productFilters";

export function getFilterOpts(
  params: ProductListUrlFilters
): ProductReviewListFilterOpts {
  return {
    product: {
      active: !!maybe(() => params?.product),
      value: params?.product
    },
    customer: {
      active: !!maybe(() => params?.customer),
      value: params?.customer
    },
    productId: {
      active: !!maybe(() => params?.productId),
      value: params?.productId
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
    rating: {
      active: maybe(
        () =>
          [params?.ratingFrom, params?.ratingTo].some(
            field => field !== undefined
          ),
        false
      ),
      value: {
        max: maybe(() => params?.ratingTo, ""),
        min: maybe(() => params?.ratingFrom, "")
      }
    },
    isPublished: {
      active: maybe(() => params.isPublished !== undefined, false),
      value: maybe(() =>
        findValueInEnum(params.isPublished, ProductReviewStatus)
      )
    }
  };
}

export function getFilterVariables(
  params: ProductListUrlFilters
): ProductReviewFilterInput {
  return {
    created: getGteLteVariables({
      gte: params?.createdFrom,
      lte: params?.createdTo
    }),
    customer: params?.customer,
    productId: params?.productId,
    search: params.query,
    product: params?.product,
    isPublished:
      params.isPublished !== undefined
        ? params.isPublished === ProductReviewStatus.PUBLISHED
        : null,
    rating: getGteLteVariables({
      gte: params?.ratingFrom,
      lte: params?.ratingTo
    })
  };
}

export function getFilterQueryParam(
  filter: IFilterElement<ProductReviewFilterKeys>,
  params: ProductListUrlFilters
): ProductListUrlFilters {
  const { name } = filter;

  switch (name) {
    case ProductReviewFilterKeys.created:
      return getMinMaxQueryParam(
        filter,
        ProductListUrlFiltersEnum.createdFrom,
        ProductListUrlFiltersEnum.createdTo
      );

    case ProductReviewFilterKeys.rating:
      return getMinMaxQueryParam(
        filter,
        ProductListUrlFiltersEnum.ratingFrom,
        ProductListUrlFiltersEnum.ratingTo
      );

    case ProductReviewFilterKeys.isPublished:
      return getSingleEnumValueQueryParam(
        filter,
        ProductListUrlFiltersEnum.isPublished,
        ProductReviewStatus
      );
    case ProductReviewFilterKeys.customer:
      return getSingleValueQueryParam(
        filter,
        ProductListUrlFiltersEnum.customer
      );
    case ProductReviewFilterKeys.productId:
      return getSingleValueQueryParam(
        filter,
        ProductListUrlFiltersEnum.productId
      );
    case ProductReviewFilterKeys.product:
      return getSingleValueQueryParam(
        filter,
        ProductListUrlFiltersEnum.product
      );
  }
}

export const {
  deleteFilterTab,
  getFilterTabs,
  saveFilterTab
} = createFilterTabUtils<ProductListUrlFilters>(PRODUCT_FILTERS_KEY);

export const { areFiltersApplied, getActiveFilters } = createFilterUtils<
  ProductListUrlQueryParams,
  ProductListUrlFilters
>({
  ...ProductListUrlFiltersEnum,
  ...ProductListUrlFiltersWithMultipleValues
});
