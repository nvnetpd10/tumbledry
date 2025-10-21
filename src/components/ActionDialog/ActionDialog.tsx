import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Button, DialogContentText,
  Typography
} from "@mui/material";
import { buttonMessages } from "@saleor/intl";
import { DialogProps } from "@saleor/types";
import classNames from "classnames";
import React, { useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { X } from "@phosphor-icons/react";
// import { IconButton } from "@mui/material";

import ConfirmButton, {
  ConfirmButtonTransitionState
} from "../ConfirmButton/ConfirmButton";



interface ActionDialogProps extends DialogProps {
  children?: React.ReactNode;
  confirmButtonLabel?: string;
  confirmButtonState?: ConfirmButtonTransitionState;
  maxWidth?: "xs" | "sm" | "md" | "lg" | "xl" | false;
  title: string;
  variant?: "default" | "delete" | "info";
  onConfirm();
}

const ActionDialog: React.FC<ActionDialogProps> = props => {
  const {
    children,
    confirmButtonLabel,
    confirmButtonState,
    open,
    title,
    variant,
    onConfirm,
    onClose,
    ...rest
  } = props;

  const intl = useIntl();
  const [showError, setShowError] = useState(false);

  const handleConfirm = () => {
    setShowError(true);
    onConfirm();
  };
  return (
    <Dialog
      sx={{ px: "30px", py: " 60px", borderRadius: "8px" }}
      fullWidth
      onClose={onClose}
      open={open}
      {...rest}
    >
      <DialogTitle
        sx={{
          textAlign: "center",
          fontSize: "24px",
          fontWeight: 600,
          font: "Inter",
          padding: "20px 30px 0px 30px"
        }}
      >
        {title}
      </DialogTitle>
      <span style={{ position: "absolute", right: 0 }}>
        <IconButton onClick={onClose}>
          <X size="20px" color="#343330" />
        </IconButton>
      </span>
      <DialogContent
        sx={{
          "& .MuiTypography-root": {
            fontFamily: "Inter",
            fontSize: "15px",
            fontWeight: 400,
            textAlign: "center",
            color: "#7D7D7D"
          }
        }}
      >
        {children}
      </DialogContent>
      <DialogActions
        sx={{ display: "flex",flexDirection:"column", marginBottom:"10px", gap:0}}
      >
         <div style={{ display: "flex", gap: "20px" }}>
        <Button
          onClick={onClose}
          sx={{
            width: "100px",
            height: "42px",
            gap: "0px",
            borderRadius: "8px",
            textTransform: "capitalize",
            border: "1px solid black",
            color: "black",
            "&:hover": {
              border: "1px solid black"
            }
          }}
          variant="outlined"
        >
          {/* <FormattedMessage {...buttonMessages.back} /> */}
          No
        </Button>
        {variant !== "info" && (
          <ConfirmButton
            transitionState={confirmButtonState}
            style={{
              width: "100px",
              height: "42px",
              gap: "0px",
              borderRadius: "8px",
              textTransform: "capitalize",
              border: "1px solid #4E36F5",
              backgroundColor: "#4E36F5",
            }}
            variant="contained"
            // onClick={onConfirm}
            onClick={handleConfirm}
          >
            {confirmButtonLabel ||
              (variant === "delete"
                ? "Block"
                : intl.formatMessage(buttonMessages.confirm))}
          </ConfirmButton>
        )}
         </div>
         {showError && (
          <Typography 
            color="#ff0000" 
            sx={{ 
              fontSize: "14px", 
              textAlign: "center",
              marginTop: "10px",
              fontWeight:500,
              fontFamily:"inter"
            }}
          >
            You are not authorized to Block the customer.
          </Typography>
        )}
      </DialogActions>
    </Dialog>
  );
};

ActionDialog.defaultProps = {
  maxWidth: "xs",
  variant: "default"
};
ActionDialog.displayName = "ActionDialog";
export default ActionDialog;
