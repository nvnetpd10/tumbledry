import { IFilter } from "@saleor/components/Filter";
import { FilterOpts, MinMax } from "@saleor/types";
import { createDateField, createTextField } from "@saleor/utils/filters/fields";
import { defineMessages, IntlShape } from "react-intl";

export enum CheckoutFilterKeys {
  email = "email",
  phone = "phone",
  orderId = "orderId",
  created = "created",
  quantityGte = "quantityGte"
}

export interface CheckoutListFilterOpts {
  email: FilterOpts<string>;
  phone: FilterOpts<string>;
  orderId: FilterOpts<string>;
  quantityGte: FilterOpts<string>;
  created: FilterOpts<MinMax>;
}

const messages = defineMessages({
  created: {
    defaultMessage: "Created",
    description: "created"
  },
  email: {
    defaultMessage: "Email",
    description: "email"
  },
  orderId: {
    defaultMessage: "Order Id",
    description: "orderId"
  },
  phone: {
    defaultMessage: "Phone",
    description: "phone"
  },
  quantityGte: {
    defaultMessage: "Quantity Greater Than",
    description: "quantityGte"
  }
});

export function createFilterStructure(
  intl: IntlShape,
  opts: CheckoutListFilterOpts
): IFilter<CheckoutFilterKeys> {
  return [
    {
      ...createTextField(
        CheckoutFilterKeys.email,
        intl.formatMessage(messages.email),
        opts.email.value
      ),
      active: opts.email.active
    },
    {
      ...createTextField(
        CheckoutFilterKeys.phone,
        intl.formatMessage(messages.phone),
        opts.phone.value
      ),
      active: opts.phone.active
    },
    {
      ...createTextField(
        CheckoutFilterKeys.orderId,
        intl.formatMessage(messages.orderId),
        opts.orderId.value
      ),
      active: opts.orderId.active
    },
    {
      ...createTextField(
        CheckoutFilterKeys.quantityGte,
        intl.formatMessage(messages.quantityGte),
        opts.quantityGte.value
      ),
      active: opts.quantityGte.active
    },
    {
      ...createDateField(
        CheckoutFilterKeys.created,
        intl.formatMessage(messages.created),
        opts.created.value
      ),
      active: opts.created.active
    }
  ];
}
