import { IFilter } from "@saleor/components/Filter";
import { FilterOpts, MinMax } from "@saleor/types";
import {
  createDateField,
  createNumberField,
  createTextField
} from "@saleor/utils/filters/fields";
import { defineMessages, IntlShape } from "react-intl";

export enum CustomerFilterKeys {
  joined = "joined",
  moneySpent = "spent",
  numberOfOrders = "orders",
  tags = "tags",
  // externalUserId="externalUserId"
  numberOfExternalOrders="numberOfExternalOrders",
  walletBalance="walletBalance"
}

export interface CustomerListFilterOpts {
  // joined: FilterOpts<MinMax>;
  // moneySpent: FilterOpts<MinMax>;
  // numberOfOrders: FilterOpts<MinMax>;
  // tags: FilterOpts<string>;
  // externalUserId:FilterOpts<string>;
  numberOfExternalOrders:FilterOpts<MinMax>,
  walletBalance:FilterOpts<MinMax>
}

const messages = defineMessages({
  // joinDate: {
  //   defaultMessage: "Join Date",
  //   description: "customer"
  // },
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
  // },
  // externalUserId:{
  //   defaultMessage:"ExternalUser Id",
  //   description:"search-by-external-user-id"
  // }
  numberOfExternalOrders: {
    defaultMessage:"Number of External Orders",
    description:"number of external order by external user"
  },
  walletBalance: {
    defaultMessage:"Wallet Balance",
    description:"wallet balance of users"
  }
});

export function createFilterStructure(
  intl: IntlShape,
  opts: CustomerListFilterOpts
): IFilter<CustomerFilterKeys> {
  return [
    // {
    //   ...createDateField(
    //     CustomerFilterKeys.joined,
    //     intl.formatMessage(messages.joinDate),
    //     opts.joined?.value
    //   ),
    //   active: opts.joined?.active
    // },
    // {
    //   ...createNumberField(
    //     CustomerFilterKeys.moneySpent,
    //     intl.formatMessage(messages.moneySpent),
    //     opts.moneySpent?.value
    //   ),
    //   active: opts.moneySpent?.active
    // },
    // {
    //   ...createNumberField(
    //     CustomerFilterKeys.numberOfOrders,
    //     intl.formatMessage(messages.numberOfOrders),
    //     opts.numberOfOrders?.value
    //   ),
    //   active: opts.numberOfOrders?.active
    // },
    // {
    //   ...createTextField(
    //     CustomerFilterKeys.tags,
    //     intl.formatMessage(messages.tags),
    //     opts.tags?.value
    //   ),
    //   active: opts.tags?.active
    // },
    // {
    //   ...createTextField(
    //     CustomerFilterKeys.externalUserId,
    //     intl.formatMessage(messages.externalUserId),
    //     opts.externalUserId?.value
    //   ),
    //   active: opts.externalUserId?.active
    // }
    {
      ...createNumberField(
        CustomerFilterKeys.numberOfExternalOrders,
        intl.formatMessage(messages.numberOfExternalOrders),
        opts.numberOfExternalOrders?.value
      ),
      active: opts.numberOfExternalOrders?.active
    },
    {
      ...createNumberField(
        CustomerFilterKeys.walletBalance,
        intl.formatMessage(messages.walletBalance),
        opts.walletBalance?.value
      ),
      active: opts.walletBalance?.active
    },
  ];
}
