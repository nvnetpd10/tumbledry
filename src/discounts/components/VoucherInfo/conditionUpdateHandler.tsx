import { maybe } from "@saleor/misc";
import { get, set, unset } from "lodash";

import { FormData } from "../VoucherCreatePage";
import { VoucherDetailsPageFormData } from "../VoucherDetailsPage";

export type IUpdateConditionField = (
  formData: VoucherDetailsPageFormData | FormData,
  options: {
    updateType: string;
    fieldName: string;
    updatedValue: unknown;
  }
) => VoucherDetailsPageFormData | FormData | null;

/**
 * Update user input into formData for conditionJson using
 * @param formData A string indicating how to run this update operation
 * @param options An object with properties:
 *    updateType - A string indicating how to run this update operation
 *    fieldName - A string indicating key to be used for storing/updating the data
 *    updatedValue - A string indicating updated value
 * @returns VoucherDetailsPageFormData | null
 */
export const updateConditionField: IUpdateConditionField = (
  formData,
  options
) => {
  const { updateType, fieldName, updatedValue } = options;
  try {
    const updatedData = { ...formData };
    const parsedAction = maybe(() => JSON.parse(updatedData.conditionJson), {
      combinator: true,
      logic_code: "and"
    });

    if (!parsedAction.condition) {
      set(parsedAction, "condition", [{ condition: {} }]);
    }

    if (updateType === "ADD_RULE_NAME") {
      set(parsedAction, "action", [updatedValue]);
    } else if (updateType === "CHECKOUT_AMOUNT") {
      if (!updatedValue) {
        unset(
          parsedAction,
          `condition[0].condition.total_checkout_amount.${fieldName}`
        );
      } else {
        const prevValues = get(
          parsedAction,
          `condition[0].condition.total_checkout_amount`
        );
        set(parsedAction, `condition[0].condition.total_checkout_amount`, {
          ...prevValues,
          [fieldName]: updatedValue
        });
      }
    } else if (updateType === "ITEM_COUNT") {
      if (!updatedValue) {
        unset(
          parsedAction,
          `condition[0].condition.total_items_count.${fieldName}`
        );
      } else {
        const prevValues = get(
          parsedAction,
          `condition[0].condition.total_items_count`
        );
        set(parsedAction, `condition[0].condition.total_items_count`, {
          ...prevValues,
          [fieldName]: updatedValue
        });
      }
    } else if (updateType === "ASSIGNED_PRODUCTS") {
      if (!updatedValue) {
        unset(parsedAction, `condition[0].condition.valid_on_skus`);
      } else {
        const prevValues = get(parsedAction, `condition[0].condition`);
        set(parsedAction, `condition[0].condition`, {
          ...prevValues,
          valid_on_skus: updatedValue
        });
      }
    } else if (updateType === "ASSIGNED_COLLECTIONS") {
      if (!updatedValue) {
        unset(parsedAction, `condition[0].condition.valid_on_collections`);
      } else {
        const prevValues = get(parsedAction, `condition[0].condition`);
        set(parsedAction, `condition[0].condition`, {
          ...prevValues,
          valid_on_collections: updatedValue
        });
      }
    } else if (updateType === "ASSIGNED_CATEGORIES") {
      if (!updatedValue) {
        unset(parsedAction, `condition[0].condition.valid_on_categories`);
      } else {
        const prevValues = get(parsedAction, `condition[0].condition`);
        set(parsedAction, `condition[0].condition`, {
          ...prevValues,
          valid_on_categories: updatedValue
        });
      }
    } else if (updateType === "ASSIGNED_CUSTOMERS") {
      if (!updatedValue) {
        unset(parsedAction, `condition[0].condition.valid_on_customers`);
      } else {
        const prevValues = get(parsedAction, `condition[0].condition`);
        set(parsedAction, `condition[0].condition`, {
          ...prevValues,
          valid_on_customers: updatedValue
        });
      }
    } else if (updateType === "ASSIGNED_BUNDLES") {
      if (!updatedValue) {
        unset(parsedAction, `condition[0].condition.valid_on_bundles`);
      } else {
        const prevValues = get(parsedAction, `condition[0].condition`);
        set(parsedAction, `condition[0].condition`, {
          ...prevValues,
          valid_on_bundles: updatedValue
        });
      }
    } else {
      return null;
    }

    updatedData.conditionJson = JSON.stringify(parsedAction);
    return updatedData;
  } catch (error) {
    console.error(error);
  }

  return null;
};
