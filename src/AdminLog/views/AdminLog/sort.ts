import { AdminLogListUrlSortField } from "@saleor/AdminLog/url";
import { ApiCallsSort } from "@saleor/types/globalTypes";
import { createGetSortQueryVariables } from "../../../utils/sort";

export function getSortQueryField(
  sort: AdminLogListUrlSortField
): ApiCallsSort {
  switch (sort) {
    case AdminLogListUrlSortField.apiName:
      return ApiCallsSort.API_NAME;
    case AdminLogListUrlSortField.actionPerformed:
      return ApiCallsSort.ACTION_PERFORMED;
    case AdminLogListUrlSortField.userName:
      return ApiCallsSort.USER;
    case AdminLogListUrlSortField.userEmail:
      return ApiCallsSort.USER_EMAIL;
    case AdminLogListUrlSortField.description:
      return ApiCallsSort.DESCRIPTION;
    case AdminLogListUrlSortField.date:
      return ApiCallsSort.CREATED;
    default:
      return undefined;
  }
}

export const getSortQueryVariables = createGetSortQueryVariables(
  getSortQueryField
);
