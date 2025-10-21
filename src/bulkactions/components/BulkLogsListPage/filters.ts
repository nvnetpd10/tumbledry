import { IFilter } from "@saleor/components/Filter";
import { FilterOpts, MinMax } from "@saleor/types";
import { createDateField, createTextField } from "@saleor/utils/filters/fields";
import { defineMessages, IntlShape } from "react-intl";

export enum BulkLogsFilterKeys {
  apiName = "apiName",
  userEmail = "userEmail",
  actionPerformed = "actionPerformed",
  created = "created"
}

export interface BulkLogsListFilterOpts {
  apiName: FilterOpts<string>;
  userEmail: FilterOpts<string>;
  actionPerformed: FilterOpts<string>;
  created: FilterOpts<MinMax>;
}

const messages = defineMessages({
  apiName: {
    defaultMessage: "Api Name",
    description: "api name",
    id: "api_name"
  },
  actionPerformed: {
    defaultMessage: "Action Performed",
    description: "action performed",
    id: "action_performed"
  },
  userEmail: {
    defaultMessage: "User Email",
    description: "user email",
    id: "user_email"
  },
  created: {
    defaultMessage: "Created",
    description: "product",
    id: "created"
  }
});

export function createFilterStructure(
  intl: IntlShape,
  opts: BulkLogsListFilterOpts
): IFilter<BulkLogsFilterKeys> {
  return [
    {
      ...createTextField(
        BulkLogsFilterKeys.apiName,
        intl.formatMessage(messages.apiName),
        opts?.apiName?.value
      ),
      active: opts?.apiName?.active
    },
    {
      ...createTextField(
        BulkLogsFilterKeys.actionPerformed,
        intl.formatMessage(messages.actionPerformed),
        opts?.actionPerformed?.value
      ),
      active: opts?.actionPerformed?.active
    },
    {
      ...createTextField(
        BulkLogsFilterKeys.userEmail,
        intl.formatMessage(messages.userEmail),
        opts?.userEmail?.value
      ),
      active: opts?.userEmail?.active
    },
    {
      ...createDateField(
        BulkLogsFilterKeys.created,
        intl.formatMessage(messages.created),
        opts?.created?.value
      ),
      active: opts?.created?.active
    }
  ];
}
