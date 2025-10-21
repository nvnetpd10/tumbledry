import { IFilter } from "@saleor/components/Filter";
import { FilterOpts } from "@saleor/types";
import { createTextField } from "@saleor/utils/filters/fields";
import { defineMessages, IntlShape } from "react-intl";
import {
  createDateField,
  createOptionsField
} from "../../../utils/filters/fields";
import { MinMax } from "../../../types";
import { TemplateMailTypeFilter, TemplateMailTypeFilterFi, TemplateMailTypeFilterlter } from "../../../types/globalTypes";

export enum TemplateListFilterKeys {
  created = "created",
  mailType = "mailType",
  subject = "subject",
  sender = "sender",
  isEnabled = "isEnabled"
}

export enum TemplateListStatus {
  ENABLED = "isEnabled",
  NOT_ENABLED = "notEnabled"
}

export interface TemplateListFilterOpts {
  created?: FilterOpts<MinMax>;
  isEnabled: FilterOpts<TemplateListStatus>;
  mailType?: FilterOpts<TemplateMailTypeFilterFilter[]>;
  subject?: FilterOpts<string>;
  sender?: FilterOpts<string>;
}

const messages = defineMessages({
  sender: {
    defaultMessage: "Sender",
    description: "sender",
    id: "sender"
  },
  subject: {
    defaultMessage: "Subject",
    description: "subject",
    id: "subject"
  },
  mailType: {
    defaultMessage: "Mail Type",
    description: "mailType",
    id: "mailType"
  },
  isEnabled: {
    defaultMessage: "Enabled",
    description: "enabled",
    id: "enabled"
  },
  enabled: {
    defaultMessage: "True",
    description: "product is visible",
    id: "true"
  },
  notEnabled: {
    defaultMessage: "False",
    description: "product is visible",
    id: "false"
  },
  created: {
    defaultMessage: "Created",
    description: "created",
    id: "created"
  }
});

export function createFilterStructure(
  intl: IntlShape,
  opts: TemplateListFilterOpts
): IFilter<TemplateListFilterKeys> {
  return [
    {
      ...createTextField(
        TemplateListFilterKeys.sender,
        intl.formatMessage(messages.sender),
        opts.sender.value
      ),
      active: opts.sender.active
    },
    {
      ...createTextField(
        TemplateListFilterKeys.subject,
        intl.formatMessage(messages.subject),
        opts.subject.value
      ),
      active: opts.subject.active
    },
    {
      ...createDateField(
        TemplateListFilterKeys.created,
        intl.formatMessage(messages.created),
        opts?.created?.value
      ),
      active: opts?.created?.active
    },
    {
      ...createOptionsField(
        TemplateListFilterKeys.mailType,
        intl.formatMessage(messages.mailType),
        opts.mailType.value,
        true,
        [
          {
            label: "Order confirm",
            value: TemplateMailTypeFilter.ORDER_CONFIRM
          },
          {
            label: "Order Confirm Debit",
            value: TemplateMailTypeFilter.ORDER_CONFIRM_DEBIT
          },
          {
            label: "Order Cancel Credit",
            value: TemplateMailTypeFilter.ORDER_CANCEL_CREDIT
          },
          {
            label: "Order Cancel Debit",
            value: TemplateMailTypeFilter.ORDER_CANCEL_DEBIT
          },
          {
            label: "Order Return Credit",
            value: TemplateMailTypeFilter.ORDER_RETURN_CREDIT,
          },
          {
            label: "Order Return Debit", 
            value: TemplateMailTypeFilter.ORDER_RETURN_DEBIT
          },
          {
            label: "Order fulfilled",
            value: TemplateMailTypeFilter.ORDER_FULFILLED
          },
          {
            label: "Order delivered", 
            value: TemplateMailTypeFilter.ORDER_DELIVERD
          },
          {
            label: "Wallet Point Expire",
            value: TemplateMailTypeFilter.WALLET_POINT_EXPIRE
          },
          {
            label: "Wallet Balance",
            value: TemplateMailTypeFilter.WALLET_BALANCE
          },
          {
            label: "Balance Credit",
            value: TemplateMailTypeFilter.BALANCE_CREDIT
          },
          {
            label: "Balance Debit",
            value: TemplateMailTypeFilter.BALANCE_DEBIT
          },
          {
            label: "Friend Order Fullfilled",
            value: TemplateMailTypeFilter.FRIEND_ORDER_FULLFILLED
          },
          {
            label: "Friend Ordered",
            value: TemplateMailTypeFilter.FRIEND_ORDERED
          },
          {
            label: "Friend Signup Using Referral",
            value: TemplateMailTypeFilter.FRIEND_SINGUP_USING_REFERRAL
          },
          {
            label: "Low Balance",
            value: TemplateMailTypeFilter.LOW_BALANCE
          },
          {
            label: "New Signup",
            value: TemplateMailTypeFilter.NEW_SIGNUP
          },
          {
            label: "Referral Initiation",
            value: TemplateMailTypeFilter.REFERRAL_INITIATION
          },
          {
            label: "Referral Shared",
            value: TemplateMailTypeFilter.REFERRAL_SHARED
          },
          {
            label: "Referred Message",
            value: TemplateMailTypeFilter.REFERRED_MESSAGE
          },
          {
            label: "Campaign",
            value: TemplateMailTypeFilter.CAMPAIGN
          },
          {
            label: "Aniversary",
            value: TemplateMailTypeFilter.ANNIVERSARY
          },
          {
            label: "Birthday",
            value: TemplateMailTypeFilter.BIRTHDAY
          }
        ]
      ),
      active: opts.mailType.active
    },
    {
      ...createOptionsField(
        TemplateListFilterKeys.isEnabled,
        intl.formatMessage(messages.isEnabled),
        [opts?.isEnabled?.value],
        false,
        [
          {
            label: intl.formatMessage(messages.enabled),
            value: TemplateListStatus?.ENABLED
          },
          {
            label: intl.formatMessage(messages.notEnabled),
            value: TemplateListStatus?.NOT_ENABLED
          }
        ]
      ),
      active: opts?.isEnabled?.active
    }
  ];
}
