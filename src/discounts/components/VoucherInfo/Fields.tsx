import TextField from "@material-ui/core/TextField";
import ControlledSwitch from "@saleor/components/ControlledSwitch";
import useShop from "@saleor/hooks/useShop";
import { maybe } from "@saleor/misc";
import { isNil } from "lodash";
import React from "react";

import { VoucherDetailsPageFormData } from "../VoucherDetailsPage";
import { actions, IField, useStyles } from "./ActionJSONHelper";
import { useActionJson } from "./useActionJson";

export const Field: React.FC<{
  value: any;
  field: IField;
  fieldUpdateFn: any;
}> = ({ value, field, fieldUpdateFn }) => {
  const classes = useStyles({});
  const shop = useShop();
  if (field.indicator === "money" || field.indicator === "percent") {
    return (
      <TextField
        key={field.field_value}
        className="input-field"
        fullWidth={false}
        label={field.label}
        name={field.field_value}
        InputProps={{
          endAdornment:
            field.indicator === "money"
              ? maybe(() => shop.defaultCurrency)
              : "%"
        }}
        value={isNil(value) ? "" : value}
        onChange={event =>
          fieldUpdateFn(
            field.field_value,
            Number.parseFloat(event.target.value)
          )
        }
      />
    );
  }
  if (field.indicator === "number") {
    return (
      <TextField
        key={field.field_value}
        className="input-field"
        label={field.label}
        name={field.field_value}
        inputProps={{
          className: classes.numberInput,
          min: 0,
          type: "number"
        }}
        onChange={event =>
          fieldUpdateFn(
            field.field_value,
            Number.parseInt(event.target.value, 10)
          )
        }
        value={isNil(value) ? "" : value}
      />
    );
  }
  if (field.indicator === "switch") {
    return (
      <ControlledSwitch
        className="input-field"
        key={field.field_value}
        checked={isNil(value) ? false : Boolean(value)}
        label={field.label}
        name={field.field_value}
        onChange={event => fieldUpdateFn(event.target.name, event.target.value)}
      />
    );
  }
  return <></>;
};

export const Fields: React.FC<{
  formData: VoucherDetailsPageFormData;
  fieldUpdateFn: any;
}> = ({ formData, fieldUpdateFn }) => {
  const [actionsData] = useActionJson(formData.actionJson);
  const ruleIndex = 0;
  const actionIndex = 0;
  const ruleName = actionsData?.[ruleIndex]?.values?.[actionIndex]?.action_name;

  const actionFields =
    ruleName &&
    actions.find(action => action.type_value === ruleName)?.type_fields;

  return (
    <>
      {actionFields?.map((field, index) => (
        <Field
          value={
            actionsData?.[ruleIndex]?.values?.[actionIndex]?.[field.field_value]
          }
          field={field}
          fieldUpdateFn={fieldUpdateFn}
          key={`${field.field_value}-${index}`}
        />
      ))}
    </>
  );
};
