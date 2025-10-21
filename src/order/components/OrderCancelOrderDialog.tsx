import {
  Box,
  Button,
  Checkbox,
  IconButton,
  Stack,
  Typography
} from "@mui/material";
import { InputLabel } from "@mui/material";
import { makeStyles, useTheme } from "@material-ui/core";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { styled } from "@mui/material/styles";
import { X } from "@phosphor-icons/react";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import useFormValidate from "@saleor/hooks/useFormValidate";
import React, { useMemo, useRef, useState } from "react";
import { globalFonts } from "@saleor/theme";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { OrderStatus, OrderStatusFilter } from "@saleor/types/globalTypes";
import moment from "moment-timezone";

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

const useStyles = makeStyles({
  orderDetails: {
    fontSize: "0.9rem !important",
    fontWeight: "600 !important",
    fontFamily: `${globalFonts.poppins} !important`
  }
});

const OrderReturnOrderDialog = ({ handleClose, open, orders, orderCancel }) => {
  const [cancelForm, setCancelForm] = useState<{
    amount: number | null;
    mode: string;
    reason: string;
  }>({
    amount: null,
    mode: "",
    reason: ""
  });

  const theme = useTheme();
  const classes = useStyles();

  // const { errors, validate } = useFormValidate(cancelForm, [
  //   { key: "amount", title: "Amount" },
  //   { key: "reason", title: "Reason" },
  //   {
  //     key: "mode",
  //     title: "Payment Mode is required"
  //   }
  // ]);

  const handleSubmit = event => {
    event.preventDefault();
    // const validationErrors = validate();
    // if (Object.keys(validationErrors).length === 0) {
    orderCancel({
      variables: {
        id: orders.id,
        reason: cancelForm.reason
      }
    });
    handleClose();
    // }
  };

  return (
    <BootstrapDialog
      onClose={handleClose}
      aria-labelledby="customized-dialog-title"
      open={open}
      sx={{
        "& .MuiPaper-root": {
          borderRadius: "20px !important",
          border: "2px solid #E7E7E7 !important",
          maxWidth: "28rem"
          //   minWidth: { md: "40rem" }
        }
      }}
    >
      <DialogTitle
        variant="h5"
        sx={{
          mr: 6,
          p: 2,
          pb: 1,
          fontWeight: 600,
          textAlign: "start",
          fontSize: "1.2rem",
          fontFamily: `${globalFonts.jkarta}`
        }}
        id="customized-dialog-title"
      >
        Order Cancellation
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
        <form onSubmit={handleSubmit}>
          {/* <Box mb={2}>
            <Typography
              sx={{
                textAlign: "start",
                fontSize: "0.875rem",
                fontWeight: 500,
                mb: "0.3rem"
              }}
              variant="body1"
            >
              Amount To Be Returned
            </Typography>
            <InputTextMui
              onChange={e => {
                errors.amount = null;
                setCancelForm(prev => ({
                  ...prev,
                  amount: e.target.value
                }));
              }}
              type="number"
            />
            {errors?.amount ? (
              <Typography color="error">{errors?.amount}</Typography>
            ) : (
              <></>
            )}
          </Box> */}
          {/* <Box mb={2}>
            <Typography
              sx={{
                textAlign: "start",
                fontSize: "0.875rem",
                fontWeight: 500,
                mb: "0.3rem"
              }}
              variant="body1"
            >
              Return As
            </Typography>
            <CustomSelect
              options={["UPI", "NEFT", "CASH"]}
              value={cancelForm.mode}
              inputLabel={"Select Payment Mode"}
              onChange={event => {
                // errors.mode = null;
                setCancelForm(prevData => ({
                  ...prevData,
                  mode: event.target.value
                }));
              }}
            />
            {errors?.mode ? (
              <Typography color="error">{errors?.mode}</Typography>
            ) : (
              <></>
            )}
          </Box> */}
          {/* <Box mb={2}>
            <Typography
              sx={{
                textAlign: "start",
                fontSize: "0.875rem",
                fontWeight: 500,
                mb: "0.3rem"
              }}
              variant="body1"
            >
              Select Reason Of Cancellation
            </Typography>

            <CustomSelect
              options={["Reason 1", "Reason 2", "Reason 3"]}
              value={cancelForm?.reason}
              onChange={event => {
                errors.reason = null;
                setCancelForm(prevData => ({
                  ...prevData,
                  reason: event.target.value
                }));
              }}
            />
            {errors?.reason ? (
              <Typography color="error">{errors?.reason}</Typography>
            ) : (
              <></>
            )}
          </Box> */}
          {/* <Box>
          <InputLabel htmlFor="detail-remark">Detail Remark</InputLabel>

          <InputTextMui
            id="detail-remark"
            fullWidth
            multiline
            rows={4}
            // value={remark}
            // onChange={e => setRemark(e.target.value)}
            margin="normal"
          />
        </Box> */}
          {/* <Box sx={{ marginLeft: "-0.5rem" }}>
            <Checkbox
              defaultChecked
              sx={{
                color: "rgba(168, 200, 32, 1)",
                "&.Mui-checked": {
                  color: "rgba(168, 200, 32, 1)"
                }
              }}
            />
            <span
              style={{ fontSize: 12, fontWeight: 600, marginLeft: "-0.3rem" }}
            >
              Sales Return
            </span>
          </Box> */}
          <Stack
            direction={"column"}
            justifyContent={"center"}
            alignItems={"left"}
          >
            <Typography
              className={classes.orderDetails}
              sx={{ paddingBottom: "0.5rem", textDecoration: "underline" }}
            >
              {orders?.number}
            </Typography>
            <Typography className={classes.orderDetails}>
              {orders?.user?.firstName} {orders?.user?.lastName}
            </Typography>
            <Typography className={classes.orderDetails}>
              Due Date: {moment(orders?.deliveryDate).format("DD-MM-YYYY")}
            </Typography>
            <Typography
              className={classes.orderDetails}
              sx={{ color: "#ED3939" }}
            >
              Order Amount: {orders?.totalNetAmount}
            </Typography>
          </Stack>
          <Typography
            variant="h6"
            fontWeight={700}
            sx={{ margin: "1.2rem 0rem" }}
          >
            Are you sure to cancel this order?
          </Typography>
          <Stack
            direction={"row"}
            justifyContent={"space-between"}
            alignItems={"center"}
            spacing={2}
            sx={{ marginTop: "1rem", marginBottom: "1rem" }}
          >
            <ButtonMui
              onClick={handleClose}
              // fullWidth
              buttonType={"tertiary"}
              sx={{
                padding: "0.7rem 0.1rem !important",
                borderRadius: "0.7rem !important",
                fontSize: "1rem !important",
                width: "6rem",
                fontWeight: "bold",
                border: "2px solid"
              }}
            >
              Cancel
            </ButtonMui>
            <ButtonMui
              // fullWidth
              type="submit"
              buttonType={"primary"}
              sx={{
                color: theme.palette.primary.contrastText,
                padding: "0.7rem 0.1rem !important",
                borderRadius: "0.7rem !important",
                fontSize: "1rem !important",
                width: "6rem",
                fontWeight: "bold"
              }}
            >
              Yes
            </ButtonMui>
          </Stack>
        </form>
      </DialogContent>
    </BootstrapDialog>
  );
};

export default OrderReturnOrderDialog;
