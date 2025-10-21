import {
  DialogTitle,
  DialogContent,
  DialogActions,
  Dialog,
  Typography,
  IconButton,
  InputAdornment,
  TextField
} from "@mui/material";
// import TextField from "@material-ui/core/TextField";
// import { TextField } from "@mui/material";
import CardSpacer from "@saleor/components/CardSpacer";
import ConfirmButton, {
  ConfirmButtonTransitionState
} from "@saleor/components/ConfirmButton";
import Form from "@saleor/components/Form";
import { buttonMessages } from "@saleor/intl";
import React, { useState } from "react";
import { defineMessages, FormattedMessage, useIntl } from "react-intl";
import { useTheme } from "@material-ui/core/styles";
import { WarningCircle, X } from "@phosphor-icons/react";
import { Eye, EyeSlash } from "@phosphor-icons/react";

export interface WalletUpdateDialogFormData {
  amount: string;
  reason: string;
  secret: string;
}
export interface WalletUpdateDialogProps {
  confirmButtonState: ConfirmButtonTransitionState;
  disabled: boolean;
  amountErrors: any[];
  reasonErrors: any[];
  secretErrors: any[];
  errors: any[];
  open: boolean;
  onSubmit: (data: WalletUpdateDialogFormData) => void;
  onClose: () => void;
  type: "add" | "deduct";
}

const messages = defineMessages({
  add: {
    defaultMessage: "Add Wallet Balance",
    description: "Add Wallet Balance"
  },
  deduct: {
    defaultMessage: "Deduct Wallet Balance",
    description: "Deduct Wallet Balance"
  },
  reason: {
    defaultMessage: "Reason to update",
    description: "Reason to update"
  },
  secret: {
    defaultMessage: "Secret Key",
    description: "Secret"
  }
});

const WalletUpdateDialog: React.FC<WalletUpdateDialogProps> = ({
  confirmButtonState,
  disabled,
  amountErrors,
  reasonErrors,
  secretErrors,
  errors: apiErrors,
  onClose,
  onSubmit,
  open,
  type
}) => {
  const [hover, setHover] = useState(false);
  const [showSecret, setShowSecret] = useState(false);
  const showSecretHandler = () => {
    setShowSecret(!showSecret);
  };
  const mouseEnterHandler = () => {
    setHover(true);
    console.log("enter");
  };
  const mouseLeaveHandler = () => {
    setHover(false);
    console.log("left");
  };
  const theme = useTheme();
  const intl = useIntl();
  const initialForm: WalletUpdateDialogFormData = {
    amount: "",
    reason: "",
    secret: ""
  };
  // const errors = useModalDialogErrors(apiErrors, open);
  // const formErrors = getFormErrors(["shippingMethod"], errors);
  // console.log(apiErrors, errors, formErrors);

  return (
    <Dialog
      onClose={onClose}
      open={open}
      fullWidth
      maxWidth="sm"
      sx={{ borderRadius: "8px" }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          paddingBottom: 0
        }}
      >
        <span
          style={{
            color:
              type === "add"
                ? "#212636"
                : type === "deduct"
                ? "#212636"
                : undefined,

            fontSize: "15.56px",
            fontWeight: 600,
            lineHeight: "24.42px",
            textAlign: "left",
            backgroundColor: "#EEEEEE",
            padding: "6px 10px",
            width:
              type === "add"
                ? "170px"
                : type === "deduct"
                ? "193px"
                : undefined,
            height: "36px",
            borderRadius: "4px",
            fontFamily: "Inter"
          }}
        >
          <FormattedMessage {...messages[type]} />
        </span>
        <span>
          <IconButton onClick={onClose}>
            <X size="20px" color="#343330" />
          </IconButton>
        </span>
      </DialogTitle>
      <Form initial={initialForm} onSubmit={onSubmit}>
        {({ change, data, submit }) => (
          <>
            <DialogContent>
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 500,
                  marginBottom: "5px",
                  color:"#212636",
                  fontFamily:"inter"
                }}
              >
                {intl.formatMessage(messages[type])}
              </Typography>
              <TextField
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px"
                  },
                  "& .MuiOutlinedInput-root.Mui-focused": {
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: theme.palette.primary.main
                    }
                  }
                }}
                InputProps={{
                  sx: {
                    "& .MuiInputBase-input": {
                      padding: "9.5px 12px" // adjust the padding here
                    }
                  }
                }}
                variant="outlined"
                autoFocus
                disabled={disabled}
                error={!!amountErrors[0] || !!apiErrors[0]}
                fullWidth
                helperText={amountErrors[0]?.message || apiErrors[0]?.message}
                name={"amount" as keyof WalletUpdateDialogFormData}
                // label={intl.formatMessage(messages[type])}
                value={data.amount}
                onChange={change}
              />
              <CardSpacer />
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 500,
                  color: "#212636",
                  fontFamily:"inter"
                }}
              >
                {intl.formatMessage(messages.reason)}
              </Typography>
              <TextField
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px"
                  },
                  "& .MuiOutlinedInput-root.Mui-focused": {
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: theme.palette.primary.main
                    }
                  }
                }}
                InputProps={{
                  sx: {
                    "& .MuiInputBase-input": {
                      padding: "9.5px 12px" // adjust the padding here
                    }
                  }
                }}
                variant="outlined"
                autoFocus
                disabled={disabled}
                error={!!reasonErrors[0] || !!apiErrors[0]}
                fullWidth
                helperText={reasonErrors[0]?.message || apiErrors[0]?.message}
                name={"reason" as keyof WalletUpdateDialogFormData}
                // label={intl.formatMessage(messages.reason)}
                value={data.reason}
                onChange={change}
              />
              <CardSpacer />
              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: 500,
                  color: "#212636",
                  fontFamily:"inter"
                }}
              >
                {intl.formatMessage(messages.secret)}
                <IconButton
                  onMouseEnter={mouseEnterHandler}
                  onMouseLeave={mouseLeaveHandler}
                >
                  <WarningCircle weight="fill" size="18px" color="#2A353D" />
                </IconButton>
                {hover && (
                  <Typography
                    sx={{
                      color: "#3348FF",
                      position: "absolute",
                      top: "168px",
                      left: "106px",
                      width: "364px",
                      height: "85px",
                      padding: "13px 16px",
                      borderRadius: "8px",
                      backgroundColor: "#E4E7FF",
                      fontSize: "12px",
                      fontWeight: 400,
                      lineHeight: "18.84px",
                      textAlign: "left",
                      fontFamily: "Inter",
                      zIndex: 5
                    }}
                  >
                    The secret key, is a private, unique key provided to super
                    admin while configuring the dashboard used to re-
                    authenticate while changing customers cashback.
                  </Typography>
                )}
              </Typography>
              <TextField
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px"
                  },
                  "& .MuiOutlinedInput-root.Mui-focused": {
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: theme.palette.primary.main
                    }
                  }
                }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={showSecretHandler}>
                        {showSecret ? (
                          <Eye width={20} height={22} />
                        ) : (
                          <EyeSlash width={20} height={22} />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                  sx: {
                    "& .MuiInputBase-input": {
                      padding: "9.5px 12px"
                    }
                  }
                }}
                type={showSecret ? "text" : "password"}
                variant="outlined"
                disabled={disabled}
                error={!!secretErrors[0] || !!apiErrors[0]}
                fullWidth
                helperText={secretErrors[0]?.message || apiErrors[0]?.message}
                name={"secret" as keyof WalletUpdateDialogFormData}
                // label={intl.formatMessage(messages.secret)}
                value={data.secret}
                onChange={change}
              />
              <CardSpacer />
              <ConfirmButton
                style={{
                  height: "40.33px",
                  borderRadius: "8.89px ",
                  color: "white",
                  textTransform: "capitalize"
                }}
                transitionState={confirmButtonState}
                color="primary"
                variant="contained"
                onClick={submit}
                disabled={!data.reason || !data.amount || !data.secret}
                fullWidth
              >
                <FormattedMessage {...messages[type]} />
              </ConfirmButton>
            </DialogContent>
          </>
        )}
      </Form>
    </Dialog>
  );
};
WalletUpdateDialog.displayName = "WalletUpdateDialog";
export default WalletUpdateDialog;
