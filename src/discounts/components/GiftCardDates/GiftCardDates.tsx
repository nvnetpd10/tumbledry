import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import TextField from "@material-ui/core/TextField";
import CardTitle from "@saleor/components/CardTitle";
import Grid from "@saleor/components/Grid";
import { DiscountErrorFragment } from "@saleor/fragments/types/DiscountErrorFragment";
import { commonMessages } from "@saleor/intl";
import { getFormErrors } from "@saleor/utils/errors";
import getDiscountErrorMessage from "@saleor/utils/errors/discounts";
import React from "react";
import { useIntl } from "react-intl";
import { GiftCardDetailsPageFormData } from "../GiftCardDetailsPage/GiftCardDetailsPage";

interface GiftCardDatesProps {
  data: GiftCardDetailsPageFormData;
  disabled: boolean;
  errors: DiscountErrorFragment[];
  onChange: (event: React.ChangeEvent<any>) => void;
}

const GiftCardDates = ({
  data,
  disabled,
  errors,
  onChange
}: GiftCardDatesProps) => {
  const intl = useIntl();

  const formErrors = getFormErrors(["expiryDate"], errors);

  return (
    <Card>
      <CardTitle
        title={intl.formatMessage({
          defaultMessage: "Active Dates",
          description: "time during gift card is active, header",
          id: "active_dates"
        })}
      />
      <CardContent>
        <Grid variant="uniform">
          {/* <TextField
            disabled={disabled}
            error={!!formErrors.startDate}
            helperText={getDiscountErrorMessage(formErrors.startDate, intl)}
            name={"startDate" as keyof GiftCardDetailsPageFormData}
            onChange={onChange}
            label={intl.formatMessage(commonMessages.startDate)}
            value={data.startDate}
            type="date"
            InputLabelProps={{
              shrink: true
            }}
            fullWidth
          /> */}
          <TextField
            disabled={disabled}
            error={!!formErrors.expiryDate}
            helperText={getDiscountErrorMessage(formErrors.expiryDate, intl)}
            name={"expiryDate" as keyof GiftCardDetailsPageFormData}
            onChange={onChange}
            label={intl.formatMessage({
              defaultMessage: "Expiry Date",
              id: "expiry_date"
            })}
            value={data.expiryDate}
            type="date"
            InputLabelProps={{
              shrink: true
            }}
            fullWidth
          />
        </Grid>
      </CardContent>
    </Card>
  );
};
export default GiftCardDates;
