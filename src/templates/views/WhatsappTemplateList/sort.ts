import { createGetSortQueryVariables } from "@saleor/utils/sort";
import { WhatsappTemplateOrderField } from "../../../types/globalTypes";
import { WhatsappTemplateListUrlSortField } from "../../urls";

export function getSortQueryField(
  sort: WhatsappTemplateListUrlSortField
): WhatsappTemplateOrderField {
  switch (sort) {
    case WhatsappTemplateListUrlSortField.shop:
      return WhatsappTemplateOrderField.SHOP;
    case WhatsappTemplateListUrlSortField.updatedDate:
      return WhatsappTemplateOrderField.UPDATED_DATE;
    case WhatsappTemplateListUrlSortField.createdDate:
      return WhatsappTemplateOrderField.CREATED_DATE;
    default:
      return undefined;
  }
}

export const getSortQueryVariables = createGetSortQueryVariables(
  getSortQueryField
);
