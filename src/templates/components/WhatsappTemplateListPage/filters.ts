import { defineMessages, IntlShape } from "react-intl";
import { FilterOpts } from "@saleor/types";
import { MinMax } from "../../../types";
import { TemplateWhatsappTypeFilter } from "../../../types/globalTypes";
import { IFilter } from "@saleor/components/Filter";
import {
    createDateField,
    createOptionsField
  } from "../../../utils/filters/fields";
export enum WhatsappTemplateListStatus {
    ENABLED = "isEnabled",
    NOT_ENABLED = "notEnabled"
  }

export enum WhatsappTemplateListFilterKeys {
    created = "created",
    templateType = "templateType",
    isEnabled = "isEnabled"
  }
export interface WhatsappTemplateListFilterOpts {
  created?: FilterOpts<MinMax>;
  isEnabled: FilterOpts<WhatsappTemplateListStatus>;
  templateType?: FilterOpts<TemplateWhatsappTypeFilter[]>;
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
    templateType: {
      defaultMessage: "Template Type",
      description: "templateType",
      id: "templateType"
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
  opts: WhatsappTemplateListFilterOpts
): IFilter<WhatsappTemplateListFilterKeys> {
  return [
    {
      ...createDateField(
        WhatsappTemplateListFilterKeys.created,
        intl.formatMessage(messages.created),
        opts?.created?.value
      ),
      active: opts?.created?.active
    },
    {
      ...createOptionsField(
        WhatsappTemplateListFilterKeys.templateType,
        intl.formatMessage(messages.templateType),
        opts.templateType.value,
        true,
        // WALLET_POINT_EXPIRE= "WALLET_POINT_EXPIRE",
        // WALLET_BALANCE="WALLET_BALANCE",
        // BALANCE_CREDIT="BALANCE_CREDIT",
        // BALANCE_DEBIT="BALANCE_DEBIT",
        // ORDER_CONFIRM="ORDER_CONFIRM",
        // ORDER_DELIVERD="ORDER_DELIVERD",
        // ORDER_FULFILLED="ORDER_FULFILLED",
        [
          {
            label: "Order confirm",
            value: TemplateWhatsappTypeFilter.ORDER_CONFIRM
          },
          {
            label: "Order Confirm Debit",
            value: TemplateWhatsappTypeFilter.ORDER_CONFIRM_DEBIT
          },
          {
            label: "Order Cancel Credit",
            value: TemplateWhatsappTypeFilter.ORDER_CANCEL_CREDIT
          },
          {
            label: "Order Cancel Debit",
            value: TemplateWhatsappTypeFilter.ORDER_CANCEL_DEBIT
          },
          {
            label: "Order Return Credit",
            value: TemplateWhatsappTypeFilter.ORDER_RETURN_CREDIT,
          },
          {
            label: "Order Return Debit", 
            value: TemplateWhatsappTypeFilter.ORDER_RETURN_DEBIT
          },
          {
            label: "Order fulfilled",
            value: TemplateWhatsappTypeFilter.ORDER_FULFILLED
          },
          {
            label: "Order delivered", 
            value: TemplateWhatsappTypeFilter.ORDER_DELIVERD
          },
          {
            label: "Wallet Point Expire",
            value: TemplateWhatsappTypeFilter.WALLET_POINT_EXPIRE
          },
          {
            label: "Wallet Balance",
            value: TemplateWhatsappTypeFilter.WALLET_BALANCE
          },
          {
            label: "Balance Credit",
            value: TemplateWhatsappTypeFilter.BALANCE_CREDIT
          },
          {
            label: "Balance Debit",
            value: TemplateWhatsappTypeFilter.BALANCE_DEBIT
          },
          {
            label: "Friend Order Fullfilled",
            value: TemplateWhatsappTypeFilter.FRIEND_ORDER_FULLFILLED
          },
          {
            label: "Friend Ordered",
            value: TemplateWhatsappTypeFilter.FRIEND_ORDERED
          },
          {
            label: "Friend Signup Using Referral",
            value: TemplateWhatsappTypeFilter.FRIEND_SINGUP_USING_REFERRAL
          },
          {
            label: "Low Balance",
            value: TemplateWhatsappTypeFilter.LOW_BALANCE
          },
          {
            label: "New Signup",
            value: TemplateWhatsappTypeFilter.NEW_SIGNUP
          },
          {
            label: "Referral Initiation",
            value: TemplateWhatsappTypeFilter.REFERRAL_INITIATION
          },
          {
            label: "Referral Shared",
            value: TemplateWhatsappTypeFilter.REFERRAL_SHARED
          },
          {
            label: "Referred Message",
            value: TemplateWhatsappTypeFilter.REFERRED_MESSAGE
          },
          {
            label: "Campaign",
            value: TemplateWhatsappTypeFilter.CAMPAIGN
          },
          {
            label: "Aniversary",
            value: TemplateWhatsappTypeFilter.ANNIVERSARY
          },
          {
            label: "Birthday",
            value: TemplateWhatsappTypeFilter.BIRTHDAY
          }
        ]
      ),
      active: opts.templateType.active
    },
    {
      ...createOptionsField(
        WhatsappTemplateListFilterKeys.isEnabled,
        intl.formatMessage(messages.isEnabled),
        [opts?.isEnabled?.value],
        false,
        [
          {
            label: intl.formatMessage(messages.enabled),
            value: WhatsappTemplateListStatus?.ENABLED
          },
          {
            label: intl.formatMessage(messages.notEnabled),
            value: WhatsappTemplateListStatus?.NOT_ENABLED
          }
        ]
      ),
      active: opts?.isEnabled?.active
    }
  ];
}