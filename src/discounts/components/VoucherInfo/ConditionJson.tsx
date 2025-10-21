import FormLabel from "@material-ui/core/FormLabel";
import makeStyles from "@material-ui/core/styles/makeStyles";
import TextField from "@material-ui/core/TextField";
import FormSpacer from "@saleor/components/FormSpacer";
import useShop from "@saleor/hooks/useShop";
import { maybe } from "@saleor/misc";
import classNames from "classnames";
import React, { Fragment, useCallback } from "react";

import { VoucherDetailsPageFormData } from "../VoucherDetailsPage";
import { updateConditionField } from "./conditionUpdateHandler";
import { useConditionJson } from "./useConditionJson";

export const useStyles = makeStyles(
  theme => ({
    leftSpace: {
      marginLeft: "1rem"
    },
    numberInput: {
      padding: theme.spacing(1.5),
      textAlign: "right"
    },
    inputField: {
      maxWidth: "20ch"
    },
    countFields: {
      display: "flex",
      alignItems: "center",
      gap: "1rem"
    },
    rightSpace: {
      marginRight: "1rem"
    },
    wrapper: {}
  }),
  { name: "ConditionJSON" }
);

export interface IConditionJSONProps {
  formData: VoucherDetailsPageFormData;
  updateFormHandler: (data: VoucherDetailsPageFormData) => void;
}

export const ConditionJSON: React.FC<IConditionJSONProps> = ({
  formData,
  updateFormHandler
}) => {
  const classes = useStyles({});
  const shop = useShop();
  const [conditionData] = useConditionJson(formData.conditionJson);
  const conditionIndex = 0;
  const currentConditionValues = maybe(
    () => conditionData.values[conditionIndex]
  );
  const minItemsCount = currentConditionValues?.itemsCount.min;
  const maxItemsCount = currentConditionValues?.itemsCount.max;
  const minCheckoutAmount = currentConditionValues?.checkoutAmount.min;
  const maxCheckoutAmount = currentConditionValues?.checkoutAmount.max;

  const updateCondition = useCallback(
    (updateType, fieldName, updatedValue) => {
      const updatedFormData = updateConditionField(formData, {
        updateType,
        fieldName,
        updatedValue
      });

      updateFormHandler(updatedFormData);
    },
    [formData, updateFormHandler]
  );

  return (
    <Fragment>
      <div className={classes.wrapper}>
        <div className={classes.countFields}>
          <FormLabel>Valid If Items Count: </FormLabel>
          <TextField
            // key={field.field_value}
            className={classNames(classes.rightSpace, classes.inputField)}
            label="Min"
            name="min-items-count"
            inputProps={{
              className: classes.numberInput,
              min: 0,
              type: "number"
            }}
            onChange={event =>
              updateCondition(
                "ITEM_COUNT",
                "min",
                Number.parseInt(event.target.value, 10)
              )
            }
            value={minItemsCount || ""}
          />

          <TextField
            // key={field.field_value}
            className={classNames(classes.rightSpace, classes.inputField)}
            label="Max"
            name="max-items-count"
            inputProps={{
              className: classes.numberInput,
              min: 0,
              type: "number"
            }}
            onChange={event =>
              updateCondition(
                "ITEM_COUNT",
                "max",
                Number.parseInt(event.target.value, 10)
              )
            }
            value={maxItemsCount || ""}
          />
        </div>
        <FormSpacer />

        <div className={classes.countFields}>
          <FormLabel>Valid If Checkout Amount: </FormLabel>
          <TextField
            // key={field.field_value}
            className={classNames(classes.rightSpace, classes.inputField)}
            fullWidth={false}
            label="Min"
            name="min-checkout-amount"
            InputProps={{
              endAdornment: maybe(() => shop.defaultCurrency)
            }}
            onChange={event =>
              updateCondition(
                "CHECKOUT_AMOUNT",
                "min",
                Number.parseInt(event.target.value, 10)
              )
            }
            value={minCheckoutAmount || ""}
          />

          <TextField
            // key={field.field_value}
            className={classNames(classes.rightSpace, classes.inputField)}
            fullWidth={false}
            label="Max"
            name="max-checkout-amount"
            InputProps={{
              endAdornment: maybe(() => shop.defaultCurrency)
            }}
            onChange={event =>
              updateCondition(
                "CHECKOUT_AMOUNT",
                "max",
                Number.parseInt(event.target.value, 10)
              )
            }
            value={maxCheckoutAmount || ""}
          />
        </div>
      </div>
    </Fragment>
  );
};
