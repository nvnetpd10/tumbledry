import { GiftCardSortField } from "../../../types/globalTypes";
import { createGetSortQueryVariables } from "../../../utils/sort";
import { GiftCardListUrlSortField } from "../../urls";

export function getSortQueryField(
  sort: GiftCardListUrlSortField
): GiftCardSortField {
  switch (sort) {
    case GiftCardListUrlSortField.created:
      return GiftCardSortField.CREATED;
    case GiftCardListUrlSortField.currentBalance:
      return GiftCardSortField.CURRENT_BALANCE;
    case GiftCardListUrlSortField.giftCode:
      return GiftCardSortField.GIFT_CODE;
    case GiftCardListUrlSortField.product:
      return GiftCardSortField.PRODUCT;
    default:
      return undefined;
  }
}

export const getSortQueryVariables = createGetSortQueryVariables(
  getSortQueryField
);
