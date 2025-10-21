import { IFilter } from "@saleor/components/Filter";
import { MultiAutocompleteChoiceType } from "@saleor/components/MultiAutocompleteSelectField";
import { sectionNames } from "@saleor/intl";
import { ProductStatus } from "@saleor/products/components/ProductListPage/filters";
import { AutocompleteFilterOpts, FilterOpts, MinMax } from "@saleor/types";
import { StockAvailability } from "@saleor/types/globalTypes";
import {
  createAutocompleteField,
  createOptionsField,
  createDateField,
  createNumberField,
  createPriceField,
  createTextField,
  createSuggestionField
} from "@saleor/utils/filters/fields";
import { defineMessages, IntlShape } from "react-intl";

export enum ProductReviewFilterKeys {
  product = "product",
  customer = "customer",
  created = "created",
  rating = "rating",
  isPublished = "isPublished",
  productId = "productId"
}

export interface ProductReviewListFilterOpts {
  product?: FilterOpts<string>;
  customer?: FilterOpts<string>;
  productId?: FilterOpts<string>;
  created?: FilterOpts<MinMax>;
  rating?: FilterOpts<MinMax>;
  isPublished?: FilterOpts<ProductReviewStatus>;
}

export enum ProductReviewStatus {
  PUBLISHED = "isPublished",
  HIDDEN = "hidden"
}

const messages = defineMessages({
  customer: {
    defaultMessage: "Customer",
    description: "prodct"
  },
  productId: {
    defaultMessage: "Product Id",
    description: "prodct"
  },
  hidden: {
    defaultMessage: "Hidden",
    description: "product is hidden"
  },
  product: {
    defaultMessage: "Product",
    description: "product"
  },
  created: {
    defaultMessage: "Created",
    description: "product"
  },
  visibility: {
    defaultMessage: "Visibility",
    description: "product visibility"
  },
  visible: {
    defaultMessage: "Visible",
    description: "product is visible"
  },
  rating: {
    defaultMessage: "Rating",
    description: "product"
  }
});

export function createFilterStructure(
  intl: IntlShape,
  opts: ProductReviewListFilterOpts
): IFilter<ProductReviewFilterKeys> {
  return [
    {
      ...createTextField(
        ProductReviewFilterKeys.customer,
        intl.formatMessage(messages.customer),
        opts?.customer?.value
      ),
      active: opts?.customer?.active
    },
    {
      ...createTextField(
        ProductReviewFilterKeys.productId,
        intl.formatMessage(messages.productId),
        opts?.productId?.value
      ),
      active: opts?.productId?.active
    },
    {
      ...createSuggestionField(
        ProductReviewFilterKeys.product,
        intl.formatMessage(messages.product),
        opts?.product?.value
      ),
      active: opts?.product?.active
    },
    {
      ...createDateField(
        ProductReviewFilterKeys.created,
        intl.formatMessage(messages.created),
        opts?.created?.value
      ),
      active: opts?.created?.active
    },
    {
      ...createNumberField(
        ProductReviewFilterKeys.rating,
        intl.formatMessage(messages.rating),
        opts?.rating?.value
      ),
      active: opts?.rating?.active
    },
    {
      ...createOptionsField(
        ProductReviewFilterKeys.isPublished,
        intl.formatMessage(messages.visibility),
        [opts?.isPublished?.value],
        false,
        [
          {
            label: intl.formatMessage(messages.visible),
            value: ProductReviewStatus?.PUBLISHED
          },
          {
            label: intl.formatMessage(messages.hidden),
            value: ProductReviewStatus?.HIDDEN
          }
        ]
      ),
      active: opts?.isPublished?.active
    }
  ];
}
