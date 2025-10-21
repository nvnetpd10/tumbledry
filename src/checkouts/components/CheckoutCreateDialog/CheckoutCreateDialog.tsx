import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import TextField from "@material-ui/core/TextField";
import { getCheckoutCreateErrorMessage } from "@saleor/checkouts/errors";
import { CheckoutCreateOrderMutation_checkoutComplete_checkoutErrors } from "@saleor/checkouts/types/CheckoutCreateOrderMutation";
import ConfirmButton, {
  ConfirmButtonTransitionState
} from "@saleor/components/ConfirmButton";
import Form from "@saleor/components/Form";
import { buttonMessages } from "@saleor/intl";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";

export interface CheckoutCreateDialogFormData {
  token: string;
}
export interface CheckoutCreateDialogProps {
  confirmButtonState: ConfirmButtonTransitionState;
  disabled: boolean;
  errors: CheckoutCreateOrderMutation_checkoutComplete_checkoutErrors[];
  open: boolean;
  onSubmit: (data: CheckoutCreateDialogFormData) => void;
  onClose: () => void;
}

const CheckoutCreateDialog: React.FC<CheckoutCreateDialogProps> = ({
  confirmButtonState,
  disabled,
  errors: apiErrors,
  onClose,
  onSubmit,
  open
}) => {
  const intl = useIntl();
  const initialForm: CheckoutCreateDialogFormData = {
    token: ""
  };
  // const errors = useModalDialogErrors(apiErrors, open);
  // const formErrors = getFormErrors(["shippingMethod"], errors);
  // console.log(apiErrors, errors, formErrors);

  return (
    <Dialog onClose={onClose} open={open} fullWidth maxWidth="sm">
      <DialogTitle>
        <FormattedMessage
          defaultMessage="Create Order"
          description="create order"
        />
      </DialogTitle>
      <Form initial={initialForm} onSubmit={onSubmit}>
        {({ change, data, submit }) => (
          <>
            <DialogContent>
              <TextField
                autoFocus
                disabled={disabled}
                error={!!apiErrors[0]}
                fullWidth
                helperText={getCheckoutCreateErrorMessage(apiErrors[0], intl)}
                name={"token" as keyof CheckoutCreateDialogFormData}
                label={intl.formatMessage({
                  defaultMessage: "Token",
                  description: "token payment data"
                })}
                value={data.token}
                onChange={change}
              />
            </DialogContent>
            <DialogActions>
              <Button onClick={onClose}>
                <FormattedMessage {...buttonMessages.back} />
              </Button>
              <ConfirmButton
                transitionState={confirmButtonState}
                color="primary"
                variant="contained"
                onClick={submit}
              >
                <FormattedMessage {...buttonMessages.create} />
              </ConfirmButton>
            </DialogActions>
          </>
        )}
      </Form>
    </Dialog>
  );
};
CheckoutCreateDialog.displayName = "CheckoutCreateDialog";
export default CheckoutCreateDialog;
