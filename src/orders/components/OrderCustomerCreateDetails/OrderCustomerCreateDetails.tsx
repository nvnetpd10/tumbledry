import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import CardTitle from "@saleor/components/CardTitle";
import { CustomerCreatePageFormData } from "@saleor/customers/components/CustomerCreatePage";
import { AccountErrorFragment } from "@saleor/fragments/types/AccountErrorFragment";
import { commonMessages } from "@saleor/intl";
import { getFormErrors } from "@saleor/utils/errors";
import getAccountErrorMessage from "@saleor/utils/errors/account";
import React from "react";
import { useIntl } from "react-intl";


const useStyles = makeStyles(
  theme => ({
    root: {
      display: "grid",
      gridColumnGap: theme.spacing(2),
      gridRowGap: theme.spacing(3),
      gridTemplateColumns: "1fr 1fr"
    },
    inputNumber:{
      '& input[type=number]': {
        '-moz-appearance': 'textfield'
    },
    '& input[type=number]::-webkit-outer-spin-button': {
        '-webkit-appearance': 'none',
        margin: 0
    },
    '& input[type=number]::-webkit-inner-spin-button': {
        '-webkit-appearance': 'none',
        margin: 0
    }
    },
    inputNumberCountryCode:{
      '& input[type=number]': {
        '-moz-appearance': 'textfield'
    },
    '& input[type=number]::-webkit-outer-spin-button': {
        '-webkit-appearance': 'none',
        margin: 0
    },
    '& input[type=number]::-webkit-inner-spin-button': {
        '-webkit-appearance': 'none',
        margin: 0
    },
    marginRight:"0.5rem",
    maxWidth:60
    },
    inputNumberContainer:{
      display: "flex"
    }
  }),
  { name: "OrderCustomerCreateDetails" }
);

export interface OrderCustomerCreateDetailsProps {
  data: CustomerCreatePageFormData;
  disabled: boolean;
  errors: AccountErrorFragment[];
  onChange: (event: React.ChangeEvent<any>) => void;
}

const OrderCustomerCreateDetails: React.FC<OrderCustomerCreateDetailsProps> = props => {
  const { data, disabled, errors, onChange } = props;

  const classes = useStyles(props);
  const intl = useIntl();

  const formErrors = getFormErrors(
    ["customerFirstName", "customerLastName", "email", "customerPhone"],
    errors
  );

  return (
   <>
       <div className={classes.root}>
          <TextField
            disabled={disabled}
            error={!!formErrors.customerFirstName}
            fullWidth
            name="customerFirstName"
            label={intl.formatMessage(commonMessages.firstName)}
            helperText={getAccountErrorMessage(
              formErrors.customerFirstName,
              intl
            )}
            type="text"
            value={data.customerFirstName}
            onChange={onChange}
          />
          <TextField
            disabled={disabled}
            error={!!formErrors.customerLastName}
            fullWidth
            name="customerLastName"
            label={intl.formatMessage(commonMessages.lastName)}
            helperText={getAccountErrorMessage(
              formErrors.customerLastName,
              intl
            )}
            type="text"
            value={data.customerLastName}
            onChange={onChange}
          />
          <TextField
            required
            disabled={disabled}
            error={!!formErrors.email}
            fullWidth
            name="email"
            label={intl.formatMessage(commonMessages.email)}
            helperText={getAccountErrorMessage(formErrors.email, intl)}
            type="email"
            value={data.email}
            onChange={onChange}
          />
          <div className={classes.inputNumberContainer}>

          <TextField
            required
            name="customerPhoneCountryCode"
            value={data.customerPhoneCountryCode}
            onChange={onChange}
            className={classes.inputNumberCountryCode}
            placeholder="+91"
          />
          <TextField
            required
            disabled={disabled}
            error={!!formErrors.customerPhone}
            fullWidth
            helperText={getAccountErrorMessage(formErrors.customerPhone, intl)}
            label={intl.formatMessage({
              defaultMessage: "Phone",
              id: "phone"
            })}
            name="customerPhone"
            value={data.customerPhone}
            onChange={onChange}
            type="number"
            className={classes.inputNumber}
          />
          </div>
        </div>
   </>
  );
};

OrderCustomerCreateDetails.displayName = "OrderCustomerCreateDetails";
export default OrderCustomerCreateDetails;
