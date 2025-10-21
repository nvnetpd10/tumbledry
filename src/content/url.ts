import urlJoin from "url-join";
import {
  ActiveTab,
  BulkAction,
  Dialog,
  Pagination,
  TabActionDialog
} from "../types";
import { stringifyQs } from "../utils/urls";

const contentSection = "/content/";

export const bannerSection = "/banners/";

export const bannerListPath = bannerSection;

export const headerListPath = () => urlJoin(contentSection + "header");

export const fileListPathPath = () => urlJoin(contentSection + "file");

export const bannerAddPath = urlJoin(bannerSection, "add");

export const bannerAddUrl = bannerAddPath;

export type BannerListUrlDialog = "delete" | TabActionDialog;

export type BannerListUrlQueryParams = ActiveTab &
  BulkAction &
  Dialog<BannerListUrlDialog> &
  Pagination;

export const bannerListUrl = (params?: BannerListUrlQueryParams): string =>
  bannerSection + "?" + stringifyQs(params);

export type BannerDetailsUrlDialog = "delete" | TabActionDialog;

export type BannerDetailsUrlQueryParams = BulkAction &
  Dialog<BannerDetailsUrlDialog>;

export const bannerDetailPath = (id: string) => urlJoin(bannerSection + id);

export const bannerDetailUrl = (
  id: string,
  params?: BannerDetailsUrlQueryParams
) => bannerDetailPath(encodeURIComponent(id)) + "?" + stringifyQs(params);
