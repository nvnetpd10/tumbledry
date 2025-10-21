import { ExportListUrlSortField } from "@saleor/Exports/urls";
import { ExportFileSortField } from "@saleor/types/globalTypes";
import { createGetSortQueryVariables } from "@saleor/utils/sort";

export function getSortQueryField(
  sort: ExportListUrlSortField
): ExportFileSortField {
  switch (sort) {
    case ExportListUrlSortField.status:
      return ExportFileSortField.STATUS;
    case ExportListUrlSortField.createdAt:
      return ExportFileSortField.CREATED_AT;
    case ExportListUrlSortField.updatedAt:
      return ExportFileSortField.UPDATED_AT;
    default:
      return undefined;
  }
}

export const getSortQueryVariables = createGetSortQueryVariables(
  getSortQueryField
);
