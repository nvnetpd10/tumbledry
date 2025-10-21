import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormLabel,
  IconButton,
  RadioGroup,
  styled,
  Typography
} from "@mui/material";
import { InputLabel } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { X } from "@phosphor-icons/react";
import CustomTimePicker from "@saleor/components/CustomTimePicker/CustomTimePicker";
import useFormValidate from "@saleor/hooks/useFormValidate";
import moment from "moment";
import { globalFonts } from "@saleor/theme";
import React, { useEffect, useMemo, useRef, useState } from "react";
import InputTextMui from "../../components/InputTextMui/InputTextMui";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { set } from "lodash";
import { makeStyles } from "@material-ui/core";
import { Radio } from "@mui/material";
import { CheckBox, Label } from "@material-ui/icons";
import CommonDropdownInput from "./CommonDropdownInput";
import { useOrder } from "../queries";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2)
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1)
  },
  "& .MuiDialog-paper": {
    border: "2px solid #E7E7E7",
    borderRadius: "1.2rem",
    minWidth: "22rem",
    [theme.breakpoints.up("md")]: {
      minWidth: "40rem"
    }
  }
}));

const useStyles = makeStyles(theme => ({
  priceHeading: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "1rem",
    borderRadius: "10px",
    backgroundColor: "#FEF7ED",
    padding: "0.3rem"
  },
  priceDetailing: {
    fontFamily: `${globalFonts.jkarta} !important`,
    fontSize: "1rem !important",
    fontWeight: "bold"
  }
}));

interface OrderReturnForm {
  garmentAmount: number | null;
  orderTime: string | null;
  returnAmount: number | null;
  orderRemark: string | null;
}

const filterOptions = [
  { key: "To be returned 1", value: "TO_BE_RETURNED_1" },
  { key: "To be returned 2", value: "TO_BE_RETURNED_2" }
];

const returnOptions = [
  { key: "Wallet", value: "WALLET" },
  { key: "Cash", value: "CASH" }
];

const OrderReturnOrderDialog = ({
  open,
  close,
  orderLines,
  // orderDetails,
  bulkOrderLineStatusUpdate
}) => {
  const classes = useStyles();
  const [returnOrderForm, setReturnOrderForm] = React.useState<OrderReturnForm>(
    {
      garmentAmount: null,
      returnAmount: null,
      orderTime: null,
      orderRemark: "reason1"
    }
  );
  const [filterValueAmount, setFilterValueAmount] = useState(
    "TO_BE_RETURNED_1"
  );

  const [filterValueReturn, setFilterValueReturn] = useState("WALLET");
  const [extraDetails, setExtraDetails] = useState(false);

  useEffect(() => {
    const amount = orderLines[0]?.lineDetail?.unitPrice?.net?.amount;
    setReturnOrderForm(prev => ({
      ...prev,
      garmentAmount: amount,
      returnAmount: amount
    }));
  }, [orderLines]);

  const { errors, validate } = useFormValidate(returnOrderForm, [
    // { key: "orderTime", title: "Order Time" },
    { key: "returnAmount", title: "Return Amount" },
    { key: "garmentAmount", title: "Amount" },
    { key: "orderRemark", title: "Reason" }
  ]);

  const handleSubmit = async event => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      const allLineIds = orderLines.flatMap(row => row.lineDetail.id);

      bulkOrderLineStatusUpdate({
        variables: {
          ids: allLineIds,
          reason: returnOrderForm.orderRemark,
          status: "UNPROCESSED"
        }
      });
      close();
      Object.keys(returnOrderForm).forEach(
        key => (returnOrderForm[key] = null)
      );
    }
  };

  const handleDialogClose = () => {
    // Reset all errors to null
    Object.keys(errors).forEach(key => {
      errors[key] = null;
    });
    Object.keys(returnOrderForm).forEach(key => {
      if (key !== "garmentAmount") {
        return (returnOrderForm[key] = null);
      }
    });
    setExtraDetails(false);
    close();
  };

  const filterItems = useMemo(
    () =>
      filterOptions.reduce<Record<string, string>>((acc, o) => {
        acc[o.key] = o.value;
        return acc;
      }, {}),
    [filterOptions]
  );

  const filterReturnItems = useMemo(
    () =>
      returnOptions.reduce<Record<string, string>>((acc, o) => {
        acc[o.key] = o.value;
        return acc;
      }, {}),
    [returnOptions]
  );

  function handleGarmentAmountChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    errors.garmentAmount = null
    const value = event.target.value;
    setReturnOrderForm(prev => ({
      ...prev,
      garmentAmount: value ? parseInt(value, 10) : null
    }));
  }

  function handleReturnAmountChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    errors.returnAmount = null
    const value = event.target.value;
    setReturnOrderForm(prev => ({
      ...prev,
      returnAmount: value ? parseInt(value, 10) : null
    }));
  }

  return (
    <BootstrapDialog
      onClose={close}
      aria-labelledby="customized-dialog-title"
      open={open}
    >
      <DialogTitle
        variant="h6"
        sx={{
          mr: 6,
          p: 2,
          fontWeight: "bold",
          fontFamily: `${globalFonts.jkarta} !important`
        }}
        id="customized-dialog-title"
      >
        Unprocessed Garment Return / SRN Details{" "}
      </DialogTitle>
      <IconButton
        aria-label="close"
        onClick={handleDialogClose}
        sx={theme => ({
          position: "absolute",
          right: 8,
          top: 8,
          color: theme.palette.grey[500]
        })}
      >
        <X size={20} />
      </IconButton>
      <form onSubmit={handleSubmit}>
        <DialogContent
          sx={{ padding: { xs: "0.5rem !important", md: "1.5rem !important" } }}
        >
          <Box
            marginBottom={2}
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            {/* <InputLabel htmlFor="select-time">Select Drop Off Time</InputLabel>
          <CustomTimePicker
            onChange={newValue => {
              errors.orderTime = null;
              setReturnOrderForm(prevValue => ({
                ...prevValue,
                orderTime: newValue
              }));
            }}
            value={returnOrderForm?.orderTime}
          /> */}
            {/* Show error message */}
            {/* {errors.orderTime && (
            <Typography color="error">{errors.orderTime}</Typography>
          )} */}
            <CommonDropdownInput
              label={"Amount"}
              value={returnOrderForm?.garmentAmount}
              onValueChange={handleGarmentAmountChange}
              filterItems={filterItems}
              filterValue={filterValueAmount}
              filterItemSet={setFilterValueAmount}
            />
            {errors.garmentAmount && (
              <Typography color="error">{errors.garmentAmount}</Typography>
            )}
            {!extraDetails ? (
              <>
                <Typography
                  sx={{
                    fontFamily: `${globalFonts.jkarta}`,
                    fontWeight: "bold",
                    fontSize: "1rem"
                  }}
                >
                  Are You Sure You Want To Return this Garment?
                </Typography>
                <Box
                  sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}
                >
                  <ButtonMui
                    buttonType="secondary"
                    sx={{
                      border: "2px solid #000",
                      borderRadius: "0.8rem",
                      backgroundColor: "#fff",
                      fontSize: "14px",
                      fontFamily: `${globalFonts.jkarta}`,
                      padding: "8px 35px",
                      width: "8rem",
                      fontWeight: "bold"
                    }}
                    onClick={handleDialogClose}
                  >
                    Cancel
                  </ButtonMui>
                  <ButtonMui
                    buttonType="primary"
                    sx={{
                      borderRadius: "0.8rem",
                      fontSize: "14px",
                      fontFamily: `${globalFonts.jkarta}`,
                      padding: "8px 35px",
                      width: "8rem",
                      fontWeight: "bold"
                    }}
                    onClick={() => {
                      setExtraDetails(true);
                    }}
                  >
                    Yes
                  </ButtonMui>
                </Box>
              </>
            ) : (
              <Box display={"flex"} flexDirection="column" gap={2}>
                <Box className={classes.priceHeading}>
                  <Typography className={classes.priceDetailing}>
                    Before Bill :
                    <span style={{ fontWeight: "bold", color: "#E77A50" }}>
                      ₹100
                    </span>
                  </Typography>
                  <Typography className={classes.priceDetailing}>
                    After Bill :
                    <span style={{ fontWeight: "bold", color: "#E77A50" }}>
                      ₹80
                    </span>
                  </Typography>
                </Box>
                <CommonDropdownInput
                  label={"Return As"}
                  placeholder={"Amount"}
                  value={returnOrderForm.returnAmount}
                  onValueChange={handleReturnAmountChange}
                  filterItems={filterReturnItems}
                  filterValue={filterValueReturn}
                  filterItemSet={setFilterValueReturn}
                />
                {errors.returnAmount && (
                  <Typography color="error">{errors.returnAmount}</Typography>
                )}
                <Box>
                  <Typography
                    className={classes.priceDetailing}
                    sx={{ fontWeight: 700 }}
                  >
                    Select Reason
                  </Typography>
                  <FormControl>
                    {/* <FormLabel id="demo-radio-buttons-group-label">
                    Gender
                  </FormLabel> */}
                    <RadioGroup
                      value={returnOrderForm.orderRemark || ""}
                      onChange={e => {
                        errors.orderRemark = null
                        setReturnOrderForm(prev => ({
                          ...prev,
                          orderRemark: e.target.value
                        }));
                      }}
                    >
                      <FormControlLabel
                        value="reason1"
                        control={
                          <Radio
                            sx={{
                              // color: "#E77A50",
                              "&.Mui-checked": {
                                color: "#E77A50"
                              }
                            }}
                          />
                        }
                        label={
                          <Typography
                            sx={{
                              fontSize: "0.9rem",
                              fontWeight: "bold",
                              fontFamily: `${globalFonts.jkarta}`
                            }}
                          >
                            Reason 1
                          </Typography>
                        }
                      />
                      <FormControlLabel
                        value="reason2"
                        control={
                          <Radio
                            sx={{
                              // color: "#E77A50",
                              "&.Mui-checked": {
                                color: "#E77A50"
                              }
                            }}
                          />
                        }
                        label={
                          <Typography
                            sx={{
                              fontSize: "0.9rem",
                              fontWeight: "bold",
                              fontFamily: `${globalFonts.jkarta}`
                            }}
                          >
                            Reason 2
                          </Typography>
                        }
                      />
                      <FormControlLabel
                        value="reason3"
                        control={
                          <Radio
                            sx={{
                              // color: "#E77A50",
                              "&.Mui-checked": {
                                color: "#E77A50"
                              }
                            }}
                          />
                        }
                        label={
                          <Typography
                            sx={{
                              fontSize: "0.9rem",
                              fontWeight: "bold",
                              fontFamily: `${globalFonts.jkarta}`
                            }}
                          >
                            Reason 3
                          </Typography>
                        }
                      />
                    </RadioGroup>
                    {errors.orderRemark && (
                      <Typography color="error">
                        {errors.orderRemark}
                      </Typography>
                    )}
                  </FormControl>
                  <Typography
                    sx={{
                      fontSize: "0.8rem",
                      fontFamily: `${globalFonts.jkarta}`,
                      fontWeight: 700,
                      marginTop: "1rem"
                    }}
                  >
                    No payment made yet, hance SRN amount will be zero and
                    garment return amount(84.00) will be adjusted with balance
                    amount.
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.8rem",
                      fontFamily: `${globalFonts.jkarta}`,
                      fontWeight: 700,
                      marginTop: "1rem"
                    }}
                  >
                    Payment Notes
                  </Typography>
                  <FormControl>
                    <FormControlLabel
                      value="printNote"
                      control={
                        <Checkbox
                          sx={{
                            "&.Mui-checked": {
                              color: "#E77A50"
                            }
                          }}
                        />
                      }
                      label={
                        <Typography
                          sx={{
                            fontSize: "0.8rem",
                            fontFamily: `${globalFonts.jkarta}`,
                            color: "#818181ff",
                            fontWeight: 400
                          }}
                        >
                          Print sale return notes
                        </Typography>
                      }
                      labelPlacement="end"
                    />
                  </FormControl>
                </Box>
              </Box>
            )}
          </Box>
          {/* <Box>
          <InputLabel htmlFor="detail-remark">Detail Remark</InputLabel>

          <InputTextMui
            id="detail-remark"
            fullWidth
            multiline
            rows={4}
            value={returnOrderForm?.orderRemark}
            onChange={e => {
              errors.orderRemark = null;
              setReturnOrderForm(prevValue => ({
                ...prevValue,
                orderRemark: e.target.value
              }));
            }}
            margin="normal"
          />
           // Show error message 
          {errors.orderRemark && (
            <Typography color="error">{errors.orderRemark}</Typography>
          )}
        </Box> */}
        </DialogContent>
        {extraDetails && (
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
                buttonType="secondary"
                sx={{
                  border: "2px solid #000",
                  borderRadius: "0.8rem",
                  backgroundColor: "#fff",
                  fontSize: "14px",
                  fontFamily: `${globalFonts.jkarta}`,
                  padding: "8px 10px",
                  width: "10rem",
                  fontWeight: "bold"
                }}
                onClick={handleDialogClose}
              >
                Cancel
              </ButtonMui>
              <ButtonMui
                buttonType="primary"
                sx={{
                  borderRadius: "0.8rem",
                  fontSize: "14px",
                  fontFamily: `${globalFonts.jkarta}`,
                  padding: "8px 10px",
                  width: "10rem",
                  fontWeight: "bold"
                }}
                onClick={handleSubmit}
              >
                Return Garment
              </ButtonMui>
            </Box>
          </DialogActions>
        )}
      </form>
    </BootstrapDialog>
  );
};

export default OrderReturnOrderDialog;
