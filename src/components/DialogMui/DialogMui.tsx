import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  styled
} from "@mui/material";
import { X } from "@phosphor-icons/react";
import React, { ReactNode } from "react";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2)
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1)
  },
  "& .MuiDialog-paper": {
    minWidth: "30rem",
    [theme.breakpoints.down("sm")]: {
      minWidth: "fit-content !important"
    }
  }
}));

interface DialogMuiProps {
  openDialog?: boolean; // Optional with default value
  onClose?: (() => void) | null; // Function or null
  children: ReactNode; // Required
  title?: string;
  sxTitle?: any;
  hideCloseButton?: boolean; //to hide close button of otp dialog
}

const DialogMui = ({
  openDialog = false,
  onClose = null,
  title,
  children,
  sxTitle = {},
  ...props
}: DialogMuiProps) => (
  <BootstrapDialog
    aria-labelledby="customized-dialog-title"
    open={openDialog}
    onClose={(_event, reason) => {
      if (reason === "escapeKeyDown" || reason === "backdropClick") {
        if (typeof onClose === "function") {
          onClose();
        } else {
          console.warn("onClose is not a function", onClose);
        }
      }
    }}
    {...props}
  >
    <DialogTitle
      variant="h5"
      sx={{ mr: 6, p: 2, color: "orange", fontWeight: "bold", ...sxTitle }}
      id="customized-dialog-title"
    >
      {title}
    </DialogTitle>
    {props?.hideCloseButton ? (
      ""
    ) : (
      <IconButton
        aria-label="close"
        onClick={onClose}
        sx={{
          position: "absolute",
          right: 8,
          top: 8,
          color: "black"
        }}
      >
        <X size={20} />
      </IconButton>
    )}
    <DialogContent>{children}</DialogContent>
  </BootstrapDialog>
);

export default DialogMui;
