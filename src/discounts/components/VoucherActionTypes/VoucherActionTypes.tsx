import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import CardTitle from "@saleor/components/CardTitle";
// import Grid from "@saleor/components/Grid";
// import RadioGroupField from "@saleor/components/RadioGroupField";
import { DiscountErrorFragment } from "@saleor/fragments/types/DiscountErrorFragment";
// import { getFormErrors } from "@saleor/utils/errors";
// import getDiscountErrorMessage from "@saleor/utils/errors/discounts";
import React from "react";
import { useIntl } from "react-intl";

// import { VoucherActionTypesEnum } from "../../../types/globalTypes";
import { VoucherDetailsPageFormData } from "../VoucherDetailsPage";

interface VoucherActionTypesProps {
  data: VoucherDetailsPageFormData;
  errors: DiscountErrorFragment[];
  disabled: boolean;
  onChange: (event: React.ChangeEvent<any>) => void;
}

const VoucherActionTypes = ({}: // data,
// disabled,
// errors,
// onChange
VoucherActionTypesProps) => {
  const intl = useIntl();

  // const formErrors = getFormErrors(["actionType"], errors);

  // const voucherTypeChoices = [
  //   {
  //     label: intl.formatMessage({
  //       defaultMessage: "Discount",
  //       description: "voucher discount type"
  //     }),
  //     value: VoucherActionTypesEnum.ADD_DISCOUNT
  //   },
  //   {
  //     label: intl.formatMessage({
  //       defaultMessage: "Free product",
  //       description: "voucher free products type"
  //     }),
  //     value: VoucherActionTypesEnum.ADD_PRODUCTS
  //   },
  // ];

  return (
    <Card>
      <CardTitle
        title={intl.formatMessage({
          defaultMessage: "Action type",
          description: "header"
        })}
      />
      <CardContent>
        {/* <Grid variant="uniform">
          <RadioGroupField
            choices={voucherTypeChoices}
            disabled={disabled}
            error={!!formErrors.actionType}
            hint={getDiscountErrorMessage(formErrors.actionType, intl)}
            name={"actionType" as keyof VoucherDetailsPageFormData}
            value={data.actionType}
            onChange={onChange}
          />
        </Grid> */}
      </CardContent>
    </Card>
  );
};
export default VoucherActionTypes;
