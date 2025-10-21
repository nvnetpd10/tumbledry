import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogContentText from "@material-ui/core/DialogContentText";
import DialogTitle from "@material-ui/core/DialogTitle";
import TextField from "@material-ui/core/TextField";
import CardSpacer from "@saleor/components/CardSpacer";
import ConfirmButton, {
  ConfirmButtonTransitionState
} from "@saleor/components/ConfirmButton";
import Form from "@saleor/components/Form";
import FormSpacer from "@saleor/components/FormSpacer";
import { OrderErrorFragment } from "@saleor/fragments/types/OrderErrorFragment";
import useModalDialogErrors from "@saleor/hooks/useModalDialogErrors";
import { buttonMessages } from "@saleor/intl";
import { getFormErrors } from "@saleor/utils/errors";
import getOrderErrorMessage from "@saleor/utils/errors/order";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";

export interface FormData {
  trackingNumber: string;
  trackingUrl: string;
  provider: string;
  displayStatus: string;
}

export interface OrderFulfillmentTrackingDialogProps {
  confirmButtonState: ConfirmButtonTransitionState;
  errors: OrderErrorFragment[];
  open: boolean;
  trackingNumber: string;
  trackingUrl: string;
  provider: string;
  displayStatus: string;
  onClose();
  onConfirm(data: FormData);
}

const OrderFulfillmentTrackingDialog: React.FC<OrderFulfillmentTrackingDialogProps> = ({
  confirmButtonState,
  errors: apiErrors,
  open,
  trackingNumber,
  trackingUrl,
  provider,
  displayStatus,
  onConfirm,
  onClose
}) => {
  const intl = useIntl();
  const errors = useModalDialogErrors(apiErrors, open);
  const initialForm: FormData = {
    trackingNumber,
    trackingUrl,
    provider,
    displayStatus
  };
  const formFields = [
    "trackingNumber",
    "trackingUrl",
    "provider",
    "displayStatus"
  ];
  const formErrors = getFormErrors(formFields, errors);
  return (
    <Dialog onClose={onClose} open={open} fullWidth maxWidth="xs">
      <Form initial={initialForm} onSubmit={onConfirm}>
        {({ change, data, submit }) => (
          <>
            <DialogTitle>
              <FormattedMessage
                defaultMessage="Add Tracking Code"
                description="dialog header"
              />
            </DialogTitle>
            <DialogContent>
              <TextField
                error={!!formErrors.trackingNumber}
                helperText={getOrderErrorMessage(
                  formErrors.trackingNumber,
                  intl
                )}
                label={intl.formatMessage({
                  defaultMessage: "Tracking number"
                })}
                name="trackingNumber"
                onChange={change}
                value={data.trackingNumber}
                fullWidth
              />
              <CardSpacer />
              <TextField
                error={!!formErrors.trackingUrl}
                helperText={getOrderErrorMessage(formErrors.trackingUrl, intl)}
                label={intl.formatMessage({
                  defaultMessage: "Tracking Url"
                })}
                name="trackingUrl"
                onChange={change}
                value={data.trackingUrl}
                fullWidth
              />
              <CardSpacer />
              <TextField
                error={!!formErrors.provider}
                helperText={getOrderErrorMessage(formErrors.provider, intl)}
                label={intl.formatMessage({
                  defaultMessage: "Provider"
                })}
                name="provider"
                onChange={change}
                value={data.provider}
                fullWidth
              />
              <CardSpacer />
              <TextField
                error={!!formErrors.displayStatus}
                helperText={getOrderErrorMessage(
                  formErrors.displayStatus,
                  intl
                )}
                label={intl.formatMessage({
                  defaultMessage: "Status"
                })}
                name="displayStatus"
                onChange={change}
                value={data.displayStatus}
                fullWidth
              />
              {errors.length > 0 && (
                <>
                  <FormSpacer />
                  {errors
                    .filter(err => !formFields.includes(err.field))
                    .map((err, index) => (
                      <DialogContentText color="error" key={index}>
                        {getOrderErrorMessage(err, intl)}
                      </DialogContentText>
                    ))}
                </>
              )}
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
                <FormattedMessage {...buttonMessages.confirm} />
              </ConfirmButton>
            </DialogActions>
          </>
        )}
      </Form>
    </Dialog>
  );
};
OrderFulfillmentTrackingDialog.displayName = "OrderFulfillmentTrackingDialog";
export default OrderFulfillmentTrackingDialog;
