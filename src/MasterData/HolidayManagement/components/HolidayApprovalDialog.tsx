import {
  Box,
  Button,
  Checkbox,
  IconButton,
  Stack,
  Typography
} from "@mui/material";
import { InputLabel } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { styled } from "@mui/material/styles";
import { X } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import React, { useMemo, useRef, useState } from "react";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2)
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1)
  },
  "& .MuiDialog-paper": {
    [theme.breakpoints.up("md")]: {
      minWidth: "30rem"
    }
  }
}));
const HolidayApprovalDialog = ({ handleClose, open }) => (
  <BootstrapDialog
    onClose={handleClose}
    aria-labelledby="customized-dialog-title"
    open={open}
  >
    <DialogTitle
      variant="h5"
      sx={{
        mr: 6,
        p: 2,
        pb: 1,
        color: "orange",
        fontWeight: 700,
        textAlign: "start",
        fontSize: "2rem"
      }}
      id="customized-dialog-title"
    >
      Holiday Approval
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
    <DialogContent>
      Send the Request to approve more than 2 consecutive holidays?
    </DialogContent>
    <DialogActions>
      <Box
        display={"flex"}
        sx={{
          width: "100%",
          justifyContent: "space-between",
          my: 1,
          gap: 2
        }}
      >
        <ButtonMui
          buttonType="primary"
          onClick={handleClose}
          sx={{ width: "50%" }}
        >
          Yes
        </ButtonMui>
        <ButtonMui
          buttonType="secondary"
          onClick={handleClose}
          sx={{ width: "50%" }}
        >
          No
        </ButtonMui>
      </Box>
    </DialogActions>
  </BootstrapDialog>
);

export default HolidayApprovalDialog;
