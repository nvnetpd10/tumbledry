import { EmailTemplateOrderField } from "@saleor/types/globalTypes";
import { TemplateListUrlSortField } from "../../urls";
import { createGetSortQueryVariables } from "@saleor/utils/sort";

export function getSortQueryField(
  sort: TemplateListUrlSortField
): EmailTemplateOrderField {
  switch (sort) {
    case TemplateListUrlSortField.shop:
      return EmailTemplateOrderField.SHOP;
    case TemplateListUrlSortField.updatedDate:
      return EmailTemplateOrderField.UPDATED_DATE;
    case TemplateListUrlSortField.createdDate:
      return EmailTemplateOrderField.CREATED_DATE;
    default:
      return undefined;
  }
}

export const getSortQueryVariables = createGetSortQueryVariables(
  getSortQueryField
);
