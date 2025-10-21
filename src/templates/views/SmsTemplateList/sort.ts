import { createGetSortQueryVariables } from "@saleor/utils/sort";
import { WhatsappTemplateOrderField } from "../../../types/globalTypes";
import { SmsTemplateListUrlSortField } from "../../urls";

export function getSortQueryField(
  sort: SmsTemplateListUrlSortField
): WhatsappTemplateOrderField {
  switch (sort) {
    case SmsTemplateListUrlSortField.shop:
      return WhatsappTemplateOrderField.SHOP;
    case SmsTemplateListUrlSortField.updatedDate:
      return WhatsappTemplateOrderField.UPDATED_DATE;
    case SmsTemplateListUrlSortField.createdDate:
      return WhatsappTemplateOrderField.CREATED_DATE;
    default:
      return undefined;
  }
}

export const getSortQueryVariables = createGetSortQueryVariables(
  getSortQueryField
);
