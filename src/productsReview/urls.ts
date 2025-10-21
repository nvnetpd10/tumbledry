import urlJoin from "url-join";

import {
  ActiveTab,
  BulkAction,
  Dialog,
  Filters,
  // FiltersAsDictWithMultipleValues,
  // FiltersWithMultipleValues,
  Pagination,
  Sort,
  TabActionDialog
} from "../types";
import { stringifyQs } from "../utils/urls";

const productSection = "/productReview/";

export const reviewAddPath = urlJoin(productSection, "add");
export const reviewAddUrl = reviewAddPath;

export const productListPath = productSection;
export type ProductListUrlDialog =
  | "publish"
  | "unpublish"
  | "delete"
  | "export"
  | "syncInventory"
  | "update-review"
  | TabActionDialog;
export enum ProductListUrlFiltersEnum {
  createdFrom = "createdFrom",
  createdTo = "createdTo",
  product = "product",
  customer = "customer",
  productId = "productId",
  // name = "name",
  isPublished = "isPublished",

  ratingFrom = "ratingFrom",
  ratingTo = "ratingTo",

  query = "query"
}
export enum ProductListUrlFiltersWithMultipleValuesEnum {
  isPublished = "isPublished"
}

export type ProductListUrlFilters = Filters<ProductListUrlFiltersEnum>;
//  &
//   FiltersWithMultipleValues<ProductListUrlFiltersWithMultipleValuesEnum>;

export enum ProductReviewsListUrlSortField {
  userName = "userName",
  rating = "rating",
  name = "name",
  published = "published",
  publicationDate = "publicationDate",
  creationDate = "creationDate",
  helpful = "helpful",
  verified = "verified",
  adminReply = "adminReply"
}
export type ProductListUrlSort = Sort<ProductReviewsListUrlSortField>;
export interface ProductListUrlQueryParams
  extends BulkAction,
    Dialog<ProductListUrlDialog>,
    ProductListUrlFilters,
    ProductListUrlSort,
    Pagination,
    ActiveTab {
  attributeId?: string;
}
export const productListUrl = (params?: ProductListUrlQueryParams): string =>
  productListPath + "?" + stringifyQs(params);

export const reviewsUpdatePath = (id: string) => urlJoin(productSection + id);
export type ProductUrlDialog = "add-product";
export type ProductUrlQueryParams = BulkAction & Dialog<ProductUrlDialog>;
export const productUrl = (id: string, params?: ProductUrlQueryParams) =>
  reviewsUpdatePath(encodeURIComponent(id)) + "?" + stringifyQs(params);

export const productAddUrl = (params?: ProductUrlQueryParams) =>
  reviewAddPath + "?" + stringifyQs(params);
