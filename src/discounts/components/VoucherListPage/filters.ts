import { IFilter } from "@saleor/components/Filter";
import { FilterOpts, MinMax } from "@saleor/types";
import {
  DiscountStatusEnum,
  VoucherDiscountType
} from "@saleor/types/globalTypes";
import {
  createDateField,
  // createNumberField,
  createOptionsField
} from "@saleor/utils/filters/fields";
import { defineMessages, IntlShape } from "react-intl";

export enum VoucherFilterKeys {
  saleType = "saleType",
  couponCode = "couponCode",
  created = "created",
  started = "started",
  expired = "expired",
  status = "status",
  timesUsed = "timesUsed"
}

export enum VoucherListStatus {
  WITH_COUPON_CODE = "WITH_COUPON_CODE",
  WITHOUT_COUPON_CODE = "WITHOUT_COUPON_CODE"
}

export interface VoucherListFilterOpts {
  saleType?: FilterOpts<VoucherDiscountType[]>;
  created?: FilterOpts<MinMax>;
  couponCode: FilterOpts<VoucherListStatus>;
  started: FilterOpts<MinMax>;
  expired: FilterOpts<MinMax>;
  status?: FilterOpts<DiscountStatusEnum[]>;
  timesUsed?: FilterOpts<MinMax>;
}

const messages = defineMessages({
  active: {
    defaultMessage: "Active",
    description: "voucher status"
  },
  expired: {
    defaultMessage: "Expired",
    description: "voucher status"
  },
  fixed: {
    defaultMessage: "Fixed amount",
    description: "discount type"
  },
  percentage: {
    defaultMessage: "Percentage",
    description: "discount type"
  },
  scheduled: {
    defaultMessage: "Scheduled",
    description: "voucher status"
  },
  started: {
    defaultMessage: "Started",
    description: "voucher start date"
  },
  status: {
    defaultMessage: "Status",
    description: "voucher status"
  },
  timesUsed: {
    defaultMessage: "Times used",
    description: "voucher"
  },
  type: {
    defaultMessage: "Discount Type"
  },
  created: {
    defaultMessage: "Created",
    description: "product"
  },
  couponCode: {
    defaultMessage: "Coupon Code",
    description: "coupon code",
    id: "coupon_code"
  },
  withCouponCode: {
    defaultMessage: "True",
    description: "coupon code",
    id: "coupon_code"
  },
  withoutCouponCode: {
    defaultMessage: "False",
    description: "coupon code",
    id: "coupon_code"
  }
});

export function createFilterStructure(
  intl: IntlShape,
  opts: VoucherListFilterOpts
): IFilter<VoucherFilterKeys> {
  return [
    {
      ...createDateField(
        VoucherFilterKeys.created,
        intl.formatMessage(messages.created),
        opts?.created?.value
      ),
      active: opts?.created?.active
    },
    {
      ...createOptionsField(
        VoucherFilterKeys.couponCode,
        intl.formatMessage(messages.couponCode),
        [opts?.couponCode?.value],
        false,
        [
          {
            label: intl.formatMessage(messages.withCouponCode),
            value: VoucherListStatus?.WITH_COUPON_CODE
          },
          {
            label: intl.formatMessage(messages.withoutCouponCode),
            value: VoucherListStatus?.WITHOUT_COUPON_CODE
          }
        ]
      ),
      active: opts?.couponCode?.active
    },
    {
      ...createDateField(
        VoucherFilterKeys.started,
        intl.formatMessage(messages.started),
        opts.started.value
      ),
      active: opts.started.active
    },
    {
      ...createDateField(
        VoucherFilterKeys.expired,
        intl.formatMessage(messages.expired),
        opts.expired.value
      ),
      active: opts.expired.active
    },
    // {
    //   ...createNumberField(
    //     VoucherFilterKeys.timesUsed,
    //     intl.formatMessage(messages.timesUsed),
    //     opts.timesUsed.value
    //   ),
    //   active: opts.timesUsed.active
    // },
    {
      ...createOptionsField(
        VoucherFilterKeys.status,
        intl.formatMessage(messages.status),
        opts.status.value,
        true,
        [
          {
            label: intl.formatMessage(messages.active),
            value: DiscountStatusEnum.ACTIVE
          },
          {
            label: intl.formatMessage(messages.expired),
            value: DiscountStatusEnum.EXPIRED
          },
          {
            label: intl.formatMessage(messages.scheduled),
            value: DiscountStatusEnum.SCHEDULED
          }
        ]
      ),
      active: opts.status.active
    }
    // {
    //   ...createOptionsField(
    //     VoucherFilterKeys.saleType,
    //     intl.formatMessage(messages.type),
    //     opts.saleType.value,
    //     false,
    //     [
    //       {
    //         label: intl.formatMessage(messages.fixed),
    //         value: VoucherDiscountType.FIXED
    //       },
    //       {
    //         label: intl.formatMessage(messages.percentage),
    //         value: VoucherDiscountType.PERCENTAGE
    //       },
    //       {
    //         label: intl.formatMessage(messages.percentage),
    //         value: VoucherDiscountType.SHIPPING
    //       }
    //     ]
    //   ),
    //   active: opts.saleType.active
    // }
  ];
}
