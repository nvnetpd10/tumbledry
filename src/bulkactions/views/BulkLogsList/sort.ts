// Sorting File
import { BulkActionCSVLogsSort } from "@saleor/types/globalTypes";
import { createGetSortQueryVariables } from "../../../utils/sort";
import { BulkLogsListUrlSortField } from "../../urls";

export function getSortQueryField(
  sort: BulkLogsListUrlSortField
): BulkActionCSVLogsSort {
  switch (sort) {
    case BulkLogsListUrlSortField?.apiName:
      return BulkActionCSVLogsSort.API_NAME;
    case BulkLogsListUrlSortField?.userEmail:
      return BulkActionCSVLogsSort.USER_EMAIL;
    case BulkLogsListUrlSortField?.actionPerformed:
      return BulkActionCSVLogsSort.ACTION_PERFORMED;
    case BulkLogsListUrlSortField?.description:
      return BulkActionCSVLogsSort.DESCRIPTION;
    case BulkLogsListUrlSortField?.created:
      return BulkActionCSVLogsSort.CREATED;
    default:
      return undefined;
  }
}

export const getSortQueryVariables = createGetSortQueryVariables(
  getSortQueryField
);
