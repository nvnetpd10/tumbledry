import { CheckoutErrorCode } from "@saleor/types/globalTypes";
import { defineMessages, IntlShape } from "react-intl";

import { CheckoutCreateOrderMutation_checkoutComplete_checkoutErrors } from "./types/CheckoutCreateOrderMutation";

export const messages = defineMessages({
  checkoutShippingMethodNotSet: {
    defaultMessage: "Shipping Method is not set"
  }
});

export function getCheckoutCreateErrorMessage(
  err: CheckoutCreateOrderMutation_checkoutComplete_checkoutErrors,
  intl: IntlShape
): string {
  switch (err?.code) {
    case CheckoutErrorCode.CHECKOUT_NOT_FULLY_PAID:
      return intl.formatMessage(messages.checkoutShippingMethodNotSet);
    case CheckoutErrorCode.SHIPPING_METHOD_NOT_SET:
      return intl.formatMessage(messages.checkoutShippingMethodNotSet);
    default:
      return err?.message;
  }
}
