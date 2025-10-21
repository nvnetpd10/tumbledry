import {
  ProductListUrlQueryParams,
  ProductReviewsListUrlSortField
} from "@saleor/productsReview/urls";
import {
  ProductReviewOrder,
  ProductReviewOrderField
} from "@saleor/types/globalTypes";
import { getOrderDirection } from "@saleor/utils/sort";
export function getSortQueryField(
  sort: ProductReviewsListUrlSortField
): ProductReviewOrderField {
  switch (sort) {
    case ProductReviewsListUrlSortField?.userName:
      return ProductReviewOrderField.USER_NAME;
    case ProductReviewsListUrlSortField?.rating:
      return ProductReviewOrderField.RATING;
    case ProductReviewsListUrlSortField?.name:
      return ProductReviewOrderField.PRODUCT_NAME;
    case ProductReviewsListUrlSortField?.published:
      return ProductReviewOrderField.PUBLISHED;
    case ProductReviewsListUrlSortField?.publicationDate:
      return ProductReviewOrderField.PUBLICATION_DATE;
    case ProductReviewsListUrlSortField?.creationDate:
      return ProductReviewOrderField.CREATION_DATE;
    case ProductReviewsListUrlSortField?.helpful:
      return ProductReviewOrderField.HELPFUL;
    case ProductReviewsListUrlSortField?.verified:
      return ProductReviewOrderField.VERIFIED;
    case ProductReviewsListUrlSortField?.adminReply:
      return ProductReviewOrderField.ADMIN_REPLY;
    default:
      return undefined;
  }
}
export function getSortQueryVariables(
  params: ProductListUrlQueryParams
): ProductReviewOrder {
  return {
    direction: getOrderDirection(params.asc),
    field: getSortQueryField(params.sort)
  };
}
