import { maybe } from "@saleor/misc";
import { isNil } from "lodash";
import { useEffect, useState } from "react";

export interface IValue {
  action_name: string;
  actions_count: number;
  percent: any | any[];
  fixed_amt: any | any[];
  qty: any | any[];
  step_qty: any | any[];
  sku: any | any[];
  is_multiple: any | any[];
  not_valid_on_multiple_line_items: boolean;
}

export interface IFieldValue {
  rule_name: string;
  values: IValue[];
}

export function useActionJson(actionJson: string) {
  const [actionsData, setActionsData] = useState<IFieldValue[]>([]);

  useEffect(() => {
    const parsedJson = maybe(() => JSON.parse(actionJson), {});
    const fieldValues: IFieldValue[] = Object.keys(parsedJson).map(key => {
      const types = Object.keys(parsedJson[key]);
      return {
        rule_name: key,
        values: types.map(type => ({
          action_name: type,
          actions_count: Array.isArray(parsedJson[key]?.[type])
            ? parsedJson[key]?.[type].length
            : 1,
          fixed_amt: maybe(
            () =>
              Array.isArray(parsedJson[key]?.[type])
                ? parsedJson[key]?.[type]?.map(i =>
                  isNil(i?.fixed_amt) ? null : i?.fixed_amt
                )
                : parsedJson[key]?.[type]?.fixed_amt,
            null
          ),
          not_valid_on_multiple_line_items: maybe(
            () =>
              Array.isArray(parsedJson[key]?.[type])
                ? parsedJson[key]?.[type]?.map(i =>
                  isNil(i?.not_valid_on_multiple_line_items) ? null : i?.not_valid_on_multiple_line_items
                )
                : parsedJson[key]?.[type]?.not_valid_on_multiple_line_items,
            null
          ),
          is_multiple: maybe(
            () =>
              Array.isArray(parsedJson[key]?.[type])
                ? parsedJson[key]?.[type]?.map(i =>
                  isNil(i?.is_multiple) ? null : i?.is_multiple
                )
                : parsedJson[key]?.[type]?.is_multiple,
            null
          ),
          percent: maybe(
            () =>
              Array.isArray(parsedJson[key]?.[type])
                ? parsedJson[key]?.[type]?.map(i =>
                  isNil(i?.percent) ? null : i?.percent
                )
                : parsedJson[key]?.[type]?.percent,
            null
          ),
          qty: maybe(
            () =>
              Array.isArray(parsedJson[key]?.[type])
                ? parsedJson[key]?.[type]?.map(i =>
                  isNil(i?.qty) ? null : i?.qty
                )
                : parsedJson[key]?.[type]?.qty,
            null
          ),
          sku: maybe(
            () =>
              Array.isArray(parsedJson[key]?.[type])
                ? parsedJson[key]?.[type]?.map(i =>
                  isNil(i?.sku) ? null : i?.sku
                )
                : parsedJson[key]?.[type]?.sku,
            null
          ),
          step_qty: maybe(
            () =>
              Array.isArray(parsedJson[key]?.[type])
                ? parsedJson[key]?.[type]?.map(i =>
                  isNil(i?.step_qty) ? null : i?.step_qty
                )
                : parsedJson[key]?.[type]?.step_qty,
            null
          )
        }))
      };
    });

    setActionsData(fieldValues);
  }, [actionJson]);

  return [actionsData];
}
