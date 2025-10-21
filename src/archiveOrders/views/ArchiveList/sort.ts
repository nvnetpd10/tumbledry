import { ArchiveListUrlSortField } from "@saleor/archiveOrders/urls";
import { ArchiveSortField } from "@saleor/types/globalTypes";
import { createGetSortQueryVariables } from "@saleor/utils/sort";

export function getSortQueryField(
  sort: ArchiveListUrlSortField
): ArchiveSortField {
  switch (sort) {
    case ArchiveListUrlSortField.number:
      return ArchiveSortField.NUMBER;
    case ArchiveListUrlSortField.date:
      return ArchiveSortField.CREATION_DATE;
    case ArchiveListUrlSortField.customer:
      return ArchiveSortField.CUSTOMER;
    case ArchiveListUrlSortField.total:
      return ArchiveSortField.TOTAL;
    case ArchiveListUrlSortField.fulfillment:
      return ArchiveSortField.FULFILLMENT_STATUS;
    default:
      return undefined;
  }
}

export const getSortQueryVariables = createGetSortQueryVariables(
  getSortQueryField
);
