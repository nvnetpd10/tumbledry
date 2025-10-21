import { IFilter } from "@saleor/components/Filter";
import { commonMessages } from "@saleor/intl";
import { exportStatusMessages } from "@saleor/misc";
import { FilterOpts, MinMax } from "@saleor/types";
import { JobStatusEnum } from "@saleor/types/globalTypes";
import {
  createDateField,
  createOptionsField,
  createTextField
} from "@saleor/utils/filters/fields";
import { defineMessages, IntlShape } from "react-intl";

export enum ExportFilterKeys {
  createdAt = "created",
  updatedAt = "updatedAt",
  app = "app",
  status = "status",
  user = "user"
}

export interface ExportListFilterOpts {
  createdAt: FilterOpts<MinMax>;
  updatedAt: FilterOpts<MinMax>;
  app: FilterOpts<string>;
  status: FilterOpts<JobStatusEnum[]>;
  user: FilterOpts<string>;
}

const messages = defineMessages({
  createdAt: {
    defaultMessage: "Created At",
    description: "date",
    id: "created_at"
  },
  updatedAt: {
    defaultMessage: "Updated At",
    description: "date",
    id: "updated_at"
  },
  app: {
    defaultMessage: "App",
    description: "app",
    id: "app"
  },
  user: {
    defaultMessage: "User",
    description: "user",
    id: "user"
  }
});

export function createFilterStructure(
  intl: IntlShape,
  opts: ExportListFilterOpts
): IFilter<ExportFilterKeys> {
  return [
    {
      ...createDateField(
        ExportFilterKeys.createdAt,
        intl.formatMessage(messages.createdAt),
        opts.createdAt.value
      ),
      active: opts.createdAt.active
    },
    {
      ...createDateField(
        ExportFilterKeys.updatedAt,
        intl.formatMessage(messages.updatedAt),
        opts.updatedAt.value
      ),
      active: opts.updatedAt.active
    },
    {
      ...createTextField(
        ExportFilterKeys.user,
        intl.formatMessage(messages.user),
        opts.user.value
      ),
      active: opts.user.active
    },
    {
      ...createTextField(
        ExportFilterKeys.app,
        intl.formatMessage(messages.app),
        opts.app.value
      ),
      active: opts.app.active
    },
    {
      ...createOptionsField(
        ExportFilterKeys.status,
        intl.formatMessage(commonMessages.status),
        opts.status.value,
        true,
        [
          {
            label: intl.formatMessage(exportStatusMessages.pending),
            value: JobStatusEnum.PENDING
          },
          {
            label: intl.formatMessage(exportStatusMessages.success),
            value: JobStatusEnum.SUCCESS
          },
          {
            label: intl.formatMessage(exportStatusMessages.failed),
            value: JobStatusEnum.FAILED
          },
          {
            label: intl.formatMessage(exportStatusMessages.deleted),
            value: JobStatusEnum.DELETED
          }
        ]
      ),
      active: opts.status.active
    }
  ];
}
