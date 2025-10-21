import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import TextField from "@material-ui/core/TextField";
import CardTitle from "@saleor/components/CardTitle";
import { ProductErrorFragment } from "@saleor/fragments/types/ProductErrorFragment";
import { commonMessages } from "@saleor/intl";
import { getFormErrors, getProductErrorMessage } from "@saleor/utils/errors";
import React from "react";
import { useIntl } from "react-intl";

interface MemberDetailsFormProps {
  data: {
    email: string;
  };
  disabled: boolean;
  errors: ProductErrorFragment[];
  onChange: (event: React.ChangeEvent<any>) => void;
}

export const MemberDetailsForm: React.FC<MemberDetailsFormProps> = ({
  disabled,
  data,
  onChange,
  errors
}) => {
  const intl = useIntl();

  const formErrors = getFormErrors(["email"], errors);

  return (
    <Card>
      <CardTitle
        title={intl.formatMessage(commonMessages.generalInformations)}
      />
      <CardContent>
        <div>
          <TextField
            label={intl.formatMessage({
              defaultMessage: "Customer Email",
              id: "customer_emails"
            })}
            name="email"
            disabled={disabled}
            value={data && data.email}
            onChange={onChange}
            error={!!formErrors.email}
            helperText={getProductErrorMessage(formErrors.email, intl)}
            InputProps={{
              autoComplete: "off",
              // endAdornment: loading && <CircularProgress size={16} />
            }}
            fullWidth
          />
        </div>
      </CardContent>
    </Card>
  );
};
export default MemberDetailsForm;
