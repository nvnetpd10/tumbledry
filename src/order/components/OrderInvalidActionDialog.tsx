import { IconButton, Typography } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { styled } from "@mui/material/styles";
import { X } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import React from "react";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
   borderRadius: '24px',
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
    borderRadius: '24px'
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1)
  },
  "& .MuiDialog-paper": {
    borderRadius: '24px !important',
    [theme.breakpoints.up("md")]: {
      minWidth: "30rem"
    }
  }
}));
const OrderMarkAsCompleteDialog = ({ handleClose, open, status }) => (
  <BootstrapDialog
    onClose={handleClose}
    aria-labelledby="customized-dialog-title"
    open={open}
    sx={{borderRadius: '24px!important'}}
  >
    <DialogTitle
      variant="h5"
      sx={{ mr: 6, p: 2, color: "orange", fontWeight: "bold", }}
      id="customized-dialog-title"
    >
      <Typography  sx={{ fontSize: "14px", lineHeight: '21px', fontWeight: '700' }}>
        Please select orders of same/correct status to apply this action!!!
      </Typography>
    </DialogTitle>
    <IconButton
      aria-label="close"
      onClick={handleClose}
      sx={theme => ({
        position: "absolute",
        right: 8,
        top: 8,
        color: theme.palette.grey[500]
      })}
    >
      <X size={20} />
    </IconButton>
    <DialogContent></DialogContent>
    <DialogActions sx={{ justifyContent: "center" }}>
      <ButtonMui
        buttonType="primary"
        onClick={handleClose}
        sx={{ paddingX: 10, color: "black" }}
      >
        Ok
      </ButtonMui>
    </DialogActions>
  </BootstrapDialog>
);

export default OrderMarkAsCompleteDialog;
