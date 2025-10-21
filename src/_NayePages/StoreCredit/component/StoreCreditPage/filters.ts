import { IFilter } from "@saleor/components/Filter";
import { FilterOpts, MinMax } from "@saleor/types";
import {
  createDateField,
  createNumberField,
  createTextField
} from "@saleor/utils/filters/fields";
import { defineMessages, IntlShape } from "react-intl";

export enum StoreCreditFilterKeys {
  joined = "joined",
  // moneySpent = "spent",
  // numberOfOrders = "orders",
  // tags = "tags"
     reason= "reason",
     source="source"
}

export interface StoreCreditListFilterOpts {
  joined: FilterOpts<MinMax>;
  // moneySpent: FilterOpts<MinMax>;
  // numberOfOrders: FilterOpts<MinMax>;
  // tags: FilterOpts<string>;
  source:FilterOpts<string>;
  reason:FilterOpts<string>;
}

const messages = defineMessages({
  joinDate: {
    defaultMessage: "Created Date",
    description: "Wallet Balance"
  },
  source: {
    defaultMessage: "Source",
    description: "Source of amount credit/debit"
  },
  reason: {
    defaultMessage: "Comment",
    description: "comment / reason of credit/debit"
  },
  // moneySpent: {
  //   defaultMessage: "Money Spent",
  //   description: "customer"
  // },
  // numberOfOrders: {
  //   defaultMessage: "Number of Orders"
  // },
  // tags: {
  //   defaultMessage: "Tags",
  //   description: "search-by-tag"
  // }
});

export function createFilterStructure(
  intl: IntlShape,
  opts: StoreCreditListFilterOpts
): IFilter<StoreCreditFilterKeys> {
  return [
    {
      ...createDateField(
        StoreCreditFilterKeys.joined,
        intl.formatMessage(messages.joinDate),
        opts.joined?.value
      ),
      active: opts.joined?.active
    },
    // {
    //   ...createNumberField(
    //     StoreCreditFilterKeys.moneySpent,
    //     intl.formatMessage(messages.moneySpent),
    //     opts.moneySpent?.value
    //   ),
    //   active: opts.moneySpent?.active
    // },
    // {
    //   ...createNumberField(
    //     StoreCreditFilterKeys.numberOfOrders,
    //     intl.formatMessage(messages.numberOfOrders),
    //     opts.numberOfOrders?.value
    //   ),
    //   active: opts.numberOfOrders?.active
    // },
    // {
    //   ...createTextField(
    //     StoreCreditFilterKeys.tags,
    //     intl.formatMessage(messages.tags),
    //     opts.tags?.value
    //   ),
    //   active: opts.tags?.active
    // },
     {
        ...createTextField(
          StoreCreditFilterKeys.reason,
          intl.formatMessage(messages.reason),
          opts.reason?.value
        ),
        active: opts.reason?.active
      },
     {
        ...createTextField(
          StoreCreditFilterKeys.source,
          intl.formatMessage(messages.source),
          opts.source?.value
        ),
        active: opts.source?.active
      }
  ];
}
