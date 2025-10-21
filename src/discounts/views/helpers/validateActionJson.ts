import { FormData } from "@saleor/discounts/components/VoucherCreatePage";
import { VoucherDetailsPageFormData } from "@saleor/discounts/components/VoucherDetailsPage";
import { maybe } from "@saleor/misc";

export const validateActionFields = (
  data: VoucherDetailsPageFormData | FormData
): string => {
  try {
    const updatedData = { ...data };
    const parsedAction = maybe(() => JSON.parse(updatedData.actionJson), {});
    const ruleName = maybe(() => Object.keys(parsedAction)[0], null);
    const actionType = maybe(
      () => Object.keys(parsedAction[ruleName])[0],
      null
    );
    const values = maybe(
      () =>
        parsedAction[ruleName][actionType] ||
        parsedAction[ruleName][actionType][0],
      null
    );

    // if (
    //   actionType === "add_discount_to_checkout" &&
    //   maybe(() => Object.values(values).every(_val => _val <= 0), true)
    // ) {
    //   console.log("checkout-amount");
    //   return "Please update discount amount / percent";
    // }
    if (
      actionType === "add_discount_to_item_total" &&
      maybe(() => Object.values(values).every(_val => _val <= 0), false)
    ) {
      return "Please update discount amount / percent";
    }
    if (
      actionType === "discount_item" &&
      maybe(() => !values.qty || values.qty <= 0, false)
    ) {
      return "Please update discount item quantity";
    } else if (
      actionType === "discount_item" &&
      maybe(() => !values.step_qty || values.step_qty <= 0, false)
    ) {
      return "Please update discount step quantity";
    }
    if (Array.isArray(values)) {
      let errorMessage = "";
      const getPosition = (index: number) => {
        switch ((index + 1) % 10) {
          case 1:
            return index + 1 + "st";
          case 2:
            return index + 1 + "nd";
          case 3:
            return index + 1 + "rd";
        }
      };
      if (values.length === 0) {
        errorMessage = "Please add at least 1 action for free products.";
      }
      values.forEach((value, index) => {
        if (
          actionType === "add_sku_to_checkout" &&
          maybe(() => !value.qty || value.qty <= 0, false)
        ) {
          errorMessage = `Please update ${getPosition(
            index
          )} free products item quantity`;
        } else if (
          actionType === "add_sku_to_checkout" &&
          maybe(() => !value.step_qty || value.step_qty <= 0, false)
        ) {
          errorMessage = `Please update ${getPosition(
            index
          )} free products step quantity`;
        } else if (
          actionType === "add_sku_to_checkout" &&
          maybe(() => !value.sku, false)
        ) {
          errorMessage = `Please select a product for ${getPosition(
            index
          )} item`;
        }
      });
      return errorMessage;
    }
  } catch (error) {
    console.error(error);
  }
  return "";
};
