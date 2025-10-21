import { FormData } from "@saleor/discounts/components/VoucherCreatePage";
import { VoucherDetailsPageFormData } from "@saleor/discounts/components/VoucherDetailsPage";
import { maybe } from "@saleor/misc";

export const validateConditionFields = (
  data: VoucherDetailsPageFormData | FormData
): string => {
  try {
    const updatedData = { ...data };
    const parsedCondition = maybe(
      () => JSON.parse(updatedData.conditionJson),
      {}
    );
    const condition = parsedCondition.condition[0].condition;
    // const ruleName = maybe(() => Object.keys(parsedAction)[0], null);
    // const actionType = maybe(() => Object.keys(parsedAction[ruleName])[0], null);
    // const values = maybe(() => parsedAction[ruleName][actionType] || parsedAction[ruleName][actionType][0], null);

    // if (
    //   !Array.isArray(condition.valid_on_skus) ||
    //   condition?.valid_on_skus?.length === 0
    // ) {
    //   return "Please select some products where condition is applicable.";
    // }
    // if (actionType === "add_discount_to_item_total" && maybe(() => Object.values(values).every(_val => _val <= 0), false)) {
    //   return "Please update discount amount / percent";
    // }
    // if (actionType === "discount_item" && maybe(() => !values.qty || values.qty <= 0, false)) {
    //   return "Please update discount item quantity";
    // } else if (actionType === "discount_item" && maybe(() => !values.step_qty || values.step_qty <= 0, false)) {
    //   return "Please update discount step quantity";
    // }
    // if (Array.isArray(values)) {
    //   let errorMessage = "";
    //   const getPosition = (index: number) => {
    //     switch ((index + 1) % 10) {
    //       case 1: return (index + 1) + "st";
    //       case 2: return (index + 1) + "nd";
    //       case 3: return (index + 1) + "rd";
    //     }
    //   }
    //   values.forEach((value, index) => {
    //     if (actionType === "add_sku_to_checkout" && maybe(() => !value.qty || value.qty <= 0, false)) {
    //       errorMessage = `Please update ${getPosition(index)} free products item quantity`;
    //     } else if (actionType === "add_sku_to_checkout" && maybe(() => !value.step_qty || value.step_qty <= 0, false)) {
    //       errorMessage = `Please update ${getPosition(index)} free products step quantity`;
    //     } else if (actionType === "add_sku_to_checkout" && maybe(() => !value.sku, false)) {
    //       errorMessage = `Please select a product for ${getPosition(index)} item`;
    //     }
    //   });
    //   return errorMessage;
    // }
  } catch (error) {
    console.error(error);
  }
  return "";
};
