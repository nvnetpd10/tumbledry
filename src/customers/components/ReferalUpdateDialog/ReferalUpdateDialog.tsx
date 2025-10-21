import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import TextField from "@material-ui/core/TextField";
import CardSpacer from "@saleor/components/CardSpacer";
import ConfirmButton, {
  ConfirmButtonTransitionState
} from "@saleor/components/ConfirmButton";
import Form from "@saleor/components/Form";
import { buttonMessages } from "@saleor/intl";
import React from "react";
import { defineMessages, FormattedMessage, useIntl } from "react-intl";

export interface ReferalUpdateDialogFormData {
  amount: string;
}
export interface ReferalUpdateDialogProps {
  confirmButtonState: ConfirmButtonTransitionState;
  disabled: boolean;
  amountErrors: any[];
  reasonErrors: any[];
  secretErrors: any[];
  errors: any[];
  open: boolean;
  onSubmit: (data: ReferalUpdateDialogFormData) => void;
  onClose: () => void;
  type: "add" | "deduct" | "addReferPrefix";
  referPrefix?: string;
}

const messages = defineMessages({
  add: {
    defaultMessage: "Add Wallet Balance",
    description: "Add Wallet Balance"
  },
  deduct: {
    defaultMessage: "Remove Wallet Balance",
    description: "Remove Wallet Balance"
  },
  reason: {
    defaultMessage: "Reason to update",
    description: "Reason to update"
  },
  secret: {
    defaultMessage: "Secret",
    description: "Secret"
  },
  addReferPrefix: {
    defaultMessage: "Add Referal Link Prefix",
    description: "Add Referal Link Prefix"
  }
});

const ReferalUpdateDialog: React.FC<ReferalUpdateDialogProps> = ({
  confirmButtonState,
  disabled,
  amountErrors,
  reasonErrors,
  secretErrors,
  errors: apiErrors,
  onClose,
  onSubmit,
  open,
  type,
  referPrefix
}) => {
  const intl = useIntl();
  const initialForm: ReferalUpdateDialogFormData = {
    amount: referPrefix || "",
  };
  // const errors = useModalDialogErrors(apiErrors, open);
  // const formErrors = getFormErrors(["shippingMethod"], errors);
  // console.log(apiErrors, errors, formErrors);

  return (
    <Dialog onClose={onClose} open={open} fullWidth maxWidth="sm">
      <DialogTitle>
        <FormattedMessage {...messages[type]} />
      </DialogTitle>
      <Form initial={initialForm} onSubmit={onSubmit}>
        {({ change, data, submit }) => (
          <>
            <DialogContent>
              <TextField
                autoFocus
                disabled={disabled}
                error={!!amountErrors[0] || !!apiErrors[0]}
                fullWidth
                helperText={amountErrors[0]?.message || apiErrors[0]?.message}
                name={"amount" as keyof ReferalUpdateDialogFormData}
                label={intl.formatMessage(messages[type])}
                value={data.amount}
                onChange={change}
              />
              <CardSpacer />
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
                disabled={!data.amount}
              >
                <FormattedMessage {...messages[type]} />
              </ConfirmButton>
            </DialogActions>
          </>
        )}
      </Form>
    </Dialog>
  );
};
ReferalUpdateDialog.displayName = "ReferalUpdateDialog";
export default ReferalUpdateDialog;
