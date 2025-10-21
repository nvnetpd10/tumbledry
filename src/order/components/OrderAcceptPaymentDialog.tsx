import { Box, Button, IconButton, InputAdornment } from "@mui/material";
import { InputLabel } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { styled } from "@mui/material/styles";
import { X } from "@phosphor-icons/react";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import React, { useMemo, useRef, useState } from "react";

import InputTextMui from "../../components/InputTextMui/InputTextMui";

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
const OrderAcceptPaymentDialog = ({ handleClose, open }) => (
  <BootstrapDialog
    onClose={handleClose}
    aria-labelledby="customized-dialog-title"
    open={open}
  >
    <DialogTitle
      variant="h5"
      sx={{ mr: 6, p: 2, color: "orange", fontWeight: "bold" }}
      id="customized-dialog-title"
    >
      Accept Payment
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
      <Box marginBottom={2}>
        <InputLabel sx={{ color: "black" }} htmlFor="amount">
          Advanced Amount
        </InputLabel>
        <InputTextMui
          id="amount"
          type="number"
          fullWidth
          startAdornment={<InputAdornment position="start">₹</InputAdornment>}
          placeholder="Enter amount"
          margin="normal"
        />
      </Box>
      <Box>
        <InputLabel sx={{ color: "black" }} htmlFor="payment-mode">
          Pay as
        </InputLabel>

        <CustomSelect
          id="payment-mode"
          options={["Select Payment Mode"]}
          sx={{ color: "#737373" }}
          value={"Select Payment Mode"}
          //   onChange={event => {
          //     setFormData(prevData => ({
          //       ...prevData,
          //       prefix: event.target.value
          //     }));
          //   }}
        />
      </Box>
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
        <Button
          variant="contained"
          color="primary"
          sx={{
            backgroundColor: "white",
            width: "50%",
            borderRadius: "10px",
            fontFamily: "Inter, sans-serif",
            fontSize: "15px",
            fontWeight: 500,
            lineHeight: "24px",
            padding: 2,
            textAlign: "center",
            cursor: "pointer",
            textTransform: "capitalize",
            color: "#B0B0B0",
            "&:hover": {
              backgroundColor: "white"
            }
          }}
          // onClick={() => navigate.push("/customer/1")}
        >
          Accept Payment
        </Button>
        <Button
          variant="contained"
          color="primary"
          sx={{
            backgroundColor: "#E77A50",
            borderRadius: "10px",
            fontFamily: "Inter, sans-serif",
            fontSize: "15px",
            fontWeight: 500,
            padding: 2,
            width: "50%",
            lineHeight: "24px",
            textAlign: "center",
            color: "black",
            textWrap: "nowrap",
            cursor: "pointer",
            textTransform: "capitalize",
            color: "white",
            "&:hover": {
              backgroundColor: "#E77A50"
            }
          }}
          onClick={handleClose}
        >
          Accept Payment & Deliver
        </Button>
      </Box>
    </DialogActions>
  </BootstrapDialog>
);

export default OrderAcceptPaymentDialog;
