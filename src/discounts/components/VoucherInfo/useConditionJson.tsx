import { maybe } from "@saleor/misc";
import { useEffect, useState } from "react";

export interface ICount {
  min?: number | undefined;
  max?: number | undefined;
}

export interface IAmount {
  min?: number | undefined;
  max?: number | undefined;
}

export interface IValue {
  // action_name: string;
  validOnSku: string[] | undefined;
  validOnCollectionIds: string[] | undefined;
  itemsCount: ICount | undefined;
  checkoutAmount: IAmount | undefined;
  validOnCategoryIds: string[] | undefined;
  validOnEmail: string[] | undefined;
  validOnBundle: string[] | undefined;
}

export interface IConditionData {
  // rule_name: string;
  values: IValue[];
}

/**
 * Use form state and get object containing all live values of form state
 * @param conditionJson string - from formData containing current state of form
 * We would use and transform it to easily work with current form state
 * @returns [conditionJson] - an array with object of transformed state of form
 */
export function useConditionJson(conditionJson: string) {
  const [conditionData, setConditionData] = useState<IConditionData | null>(
    null
  );

  useEffect(() => {
    const parsedJson = maybe(() => JSON.parse(conditionJson), {});
    const conditionValues: IConditionData = {
      // rule_name: key,
      values: maybe(() =>
        parsedJson.condition.map(_condition => ({
          validOnSku: _condition.condition.valid_on_skus,
          validOnCollectionIds: _condition.condition.valid_on_collections,
          validOnCategoryIds: _condition.condition.valid_on_categories,
          validOnEmail: _condition.condition.valid_on_customers,
          validOnBundle: _condition.condition.valid_on_bundles,
          itemsCount: maybe(() => ({
            max: _condition.condition.total_items_count?.max,
            min: _condition.condition.total_items_count?.min
          })),
          checkoutAmount: maybe(() => ({
            max: _condition.condition.total_checkout_amount?.max,
            min: _condition.condition.total_checkout_amount?.min
          }))
        }))
      )
    };

    setConditionData(conditionValues);
  }, [conditionJson]);

  return [conditionData];
}
