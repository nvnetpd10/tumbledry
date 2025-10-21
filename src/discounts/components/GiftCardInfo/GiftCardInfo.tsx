import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import TextField from "@material-ui/core/TextField";
import CardTitle from "@saleor/components/CardTitle";
import FormSpacer from "@saleor/components/FormSpacer";
import { DiscountErrorFragment } from "@saleor/fragments/types/DiscountErrorFragment";
// import { ListActions, ListProps } from "@saleor/types";
import { getFormErrors } from "@saleor/utils/errors";
import getDiscountErrorMessage from "@saleor/utils/errors/discounts";
import React, { useEffect, useState } from "react";
import { useIntl } from "react-intl";
import { GiftCardDetailsPageFormData } from "../GiftCardDetailsPage/GiftCardDetailsPage";
import ControlledCheckbox from "@saleor/components/ControlledCheckbox";
import {
  useGiftCardActivateMutation,
  useGiftCardDeactivateMutation
} from "../../mutations";
import useNotifier from "../../../hooks/useNotifier";

interface GiftCardInfoProps {
  data: GiftCardDetailsPageFormData;
  errors: DiscountErrorFragment[];
  variant: "create" | "update";
  onChange: (event: any) => void;
  id: string;
  onRefetch: () => void;
}

const GiftCardInfo = ({
  data,
  errors,
  variant,
  onChange,
  id,
  onRefetch
}: GiftCardInfoProps) => {
  const intl = useIntl();
  const notify = useNotifier();

  const [active, setActive] = useState(data?.isActive);

  const [giftCardActivate] = useGiftCardActivateMutation({
    onCompleted: data => {
      const errors = data?.giftCardActivate?.giftCardErrors;
      if (errors?.length === 0) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Gift Card Activated",
            id: "Gift_Card_Activation_success"
          })
        });
        onRefetch();
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0]?.message,
            description: "Gift Card Activation failed",
            id: "Gift_Card_Activation_failed"
          })
        });
      }
    }
  });
  const [giftCardDeactivate] = useGiftCardDeactivateMutation({
    onCompleted: data => {
      const errors = data?.giftCardDeactivate?.giftCardErrors;
      if (errors?.length === 0) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Gift Card Deactivated",
            id: "Gift_Card_Deactivation_success"
          })
        });
        onRefetch();
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0]?.message,
            description: "Gift Card Deactivation failed",
            id: "Gift_Card_Deactivation_failed"
          })
        });
      }
    }
  });

  const formerrors = getFormErrors(
    ["customerEmail", "code", "initialBalance"],
    errors
  );

  useEffect(() => {
    setActive(data?.isActive);
  }, [data?.isActive]);

  const statusHandler = () => {
    setActive(currectActive => {
      return !currectActive;
    });
    if (active === true) {
      giftCardDeactivate({
        variables: { id }
      });
    } else {
      giftCardActivate({
        variables: { id }
      });
    }
  };

  return (
    <Card>
      <CardTitle title={"Fill details"} />
      <CardContent>
        {variant === "update" && (
          <>
            <TextField
              disabled={true}
              error={!!formerrors?.code}
              fullWidth
              helperText={getDiscountErrorMessage(formerrors?.code, intl)}
              name={"code" as keyof GiftCardDetailsPageFormData}
              label={intl.formatMessage({
                defaultMessage: "Gift Code*",
                id: "Gift_Code"
              })}
              value={data?.code}
              onChange={onChange}
            />
            <FormSpacer />
          </>
        )}
        <TextField
          error={!!formerrors?.customerEmail}
          fullWidth
          style={{ marginTop: "8px" }}
          helperText={getDiscountErrorMessage(formerrors?.customerEmail, intl)}
          name={"customerEmail" as keyof GiftCardDetailsPageFormData}
          label={intl.formatMessage({
            defaultMessage: "Customer Email*",
            id: "customer_email"
          })}
          value={data?.customerEmail}
          onChange={onChange}
          disabled={variant === "update"}
        />
        <FormSpacer />

        <TextField
          error={!!formerrors?.initialBalance}
          fullWidth
          style={{ marginTop: "8px" }}
          helperText={getDiscountErrorMessage(formerrors?.initialBalance, intl)}
          name={"initialBalance" as keyof GiftCardDetailsPageFormData}
          label={intl.formatMessage({
            defaultMessage: "Initial Balance*",
            id: "initial_balance"
          })}
          type="number"
          value={data?.initialBalance}
          onChange={onChange}
          disabled={variant === "update"}
        />
        <FormSpacer />
        {variant === "update" && (
          <>
            <TextField
              error={!!formerrors?.remainingBalance}
              fullWidth
              style={{ marginTop: "8px" }}
              helperText={getDiscountErrorMessage(
                formerrors?.remainingBalance,
                intl
              )}
              name={"remainingBalance" as keyof GiftCardDetailsPageFormData}
              label={intl.formatMessage({
                defaultMessage: "Remaining Balance",
                id: "remaining_balance"
              })}
              type="number"
              value={data?.remainingBalance}
              onChange={onChange}
            />
            <FormSpacer />
          </>
        )}
        {variant === "update" ? (
          <ControlledCheckbox
            checked={active}
            label={intl.formatMessage({
              defaultMessage: "Active",
              description: "is Active",
              id: "isActive"
            })}
            name={"isActive" as keyof GiftCardDetailsPageFormData}
            onChange={statusHandler}
          />
        ) : (
          <ControlledCheckbox
            checked={data.isActive}
            label={intl.formatMessage({
              defaultMessage: "Active",
              description: "is Active",
              id: "isActive"
            })}
            name={"isActive" as keyof GiftCardDetailsPageFormData}
            onChange={onChange}
          />
        )}
      </CardContent>
    </Card>
  );
};
export default GiftCardInfo;
