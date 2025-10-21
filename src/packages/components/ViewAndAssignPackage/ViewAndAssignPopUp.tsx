import {
  Box,
  Stack,
  Typography,
  InputLabel,
  Grid,
  TextField,
  InputAdornment,
  IconButton
} from "@mui/material";
import { CalendarToday } from "@mui/icons-material";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import React, { ReactNode, useEffect, useState } from "react";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import { makeStyles } from "@material-ui/core";
import { CalendarBlank } from "@phosphor-icons/react";
import moment from "moment-timezone";
import { Moment } from "moment-timezone";
import CustomDatePicker from "@saleor/components/CustomDatePicker/CustomDatePicker";
import { useRef } from "react";
import Checkbox from "@saleor/components/Checkbox";
import ShadowWrapper from "@saleor/components/ShadowWrapper";
import FilterSelectMui from "@saleor/components/FilterSelect/CommonFilter";
import DotTick from "../../../_assets/svgIcons/DotTick";
import FailedTick from "../../../_assets/svgIcons/FailedTick";

interface OpenDialogProps {
  enable: boolean;
  title?: string | null;
  message?: string | null | ReactNode;
  dialog: string | null;
  submit?: () => void;
  closeDialog?: () => void;
  props?: Record<string, any>;
}

interface ViewAndAssignPopUpProps {
  openDialog: OpenDialogProps;
  setOpenDialog: React.Dispatch<React.SetStateAction<OpenDialogProps>>;
  handleClose: () => void;
}

const useStyles = makeStyles({
  buttonStyling: {
    padding: "0.5rem 0.1rem !important",
    borderRadius: "0.7rem !important",
    fontSize: "0.9rem !important"
  }
});

const ViewAndAssignPopUp: React.FC<ViewAndAssignPopUpProps> = ({
  openDialog,
  setOpenDialog,
  handleClose
}) => {
  const classes = useStyles();
  const [sentAppearance, setSentAppearance] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState("Send Payment Link");
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setSelectedPayment("Send Payment Link");
    setOpen(true);
  };

  const [checked, setChecked] = useState(false);
  const [filter, setFilter] = useState("All");
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [draftDate, setDraftDate] = useState<Moment | null>(null);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const [formData, setFormData] = useState({
    startDate: "",
    amount: 5000,
    paymentNote: ""
  });

  const handleOpenCalendar = () => {
    if (inputRef.current) {
      inputRef.current.showPicker?.();
      inputRef.current.focus();
    }
  };
  // Add this function in your component, before the return statement
  const isDateDisabled = (date: Date) => {
    // Option 1: Don't disable any dates
    return false;

    // Option 2: Disable weekends (uncomment if needed)
    // const day = date.getDay();
    // return day === 0 || day === 6; // 0 = Sunday, 6 = Saturday

    // Option 3: Disable specific dates (uncomment if needed)
    // const disabledDates = ['2025-10-01', '2025-10-15'];
    // return disabledDates.includes(moment(date).format('YYYY-MM-DD'));
  };

  const formatDateWithSuffix = (dateString: string) => {
    const date = moment(dateString, "YYYY-MM-DD");
    const day = date.date();
    const suffix =
      day === 1 || day === 21 || day === 31
        ? "st"
        : day === 2 || day === 22
        ? "nd"
        : day === 3 || day === 23
        ? "rd"
        : "th";
    return date.format(`MMM D[${suffix}], YYYY`);
  };

  const handlePaymentNoteChange = e => {
    setFormData({ ...formData, paymentNote: e.target.value });
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    const value = e.target.value;
    const num = Number(value);
    if (!isNaN(num)) {
      setFormData(prev => ({ ...prev, amount: num }));
    }
  };

  const handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, startDate: e.target.value }));
  };

  // const handlePaymentNoteChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   setFormData(prev => ({ ...prev, paymentNote: e.target.value }))
  // }

  const handleAssignClick = () => {
    handleClose();
    setTimeout(() => {
      setOpenDialog({
        enable: true,
        title: "Package Details",
        message: null,
        dialog: "packageDetails",
        submit: () => {},
        closeDialog: () => setOpenDialog(prev => ({ ...prev, enable: false })),
        props: {
          packageData: formData
        }
      });
    }, 100);
  };

  const PaymentDialog = {
    title: (
      <Typography
        fontFamily="Poppins"
        fontWeight={600}
        fontSize="20px"
        sx={{ color: "rgb(0,0,0,1)" }}
      >
        Assign Package
      </Typography>
    ),
    content: () => (
      <Stack spacing={4} sx={{ fontFamily: "Poppins", color: "rgb(0,0,0,1)" }}>
        <Box>
          <Typography
            variant="subtitle1"
            fontWeight={500}
            fontFamily="Poppins"
            sx={{ fontSize: "16px", mb: 2, color: "rgb(0,0,0,1)" }}
          >
            PACKAGE DETAILS
          </Typography>
          <Typography
            variant="subtitle1"
            fontWeight={700}
            fontFamily="Poppins"
            sx={{ fontSize: "14px", mb: 2, color: "rgb(0,0,0,1)" }}
          >
            PKS11502
          </Typography>

          <Stack spacing={1} mt={2}>
            <Stack direction="row" spacing={1}>
              <Typography
                fontWeight={400}
                fontFamily="Poppins"
                sx={{ minWidth: 200, fontSize: "16px", color: "rgb(0,0,0,1)" }}
              >
                Package Name
              </Typography>
              <Typography
                fontFamily="Poppins"
                sx={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "rgb(0,0,0,1)"
                }}
              >
                50000_with 30% Discount
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1}>
              <Typography
                fontWeight={400}
                fontFamily="Poppins"
                sx={{ minWidth: 200, fontSize: "16px", color: "rgb(0,0,0,1)" }}
              >
                Description
              </Typography>
              <Typography
                fontFamily="Poppins"
                sx={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "rgb(0,0,0,1)"
                }}
              >
                50000_with 30% Discount On All Services
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1}>
              <Typography
                fontWeight={400}
                fontFamily="Poppins"
                sx={{ minWidth: 200, fontSize: "16px", color: "rgb(0,0,0,1)" }}
              >
                Wallet Balance
              </Typography>
              <Typography
                fontFamily="Poppins"
                sx={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "rgb(0,0,0,1)"
                }}
              >
                5000
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1}>
              <Typography
                fontWeight={400}
                fontFamily="Poppins"
                sx={{ minWidth: 200, fontSize: "16px", color: "rgb(0,0,0,1)" }}
              >
                Duration
              </Typography>
              <Typography
                fontFamily="Poppins"
                sx={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "rgb(0,0,0,1)"
                }}
              >
                Unlimited
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1}>
              <Typography
                fontWeight={400}
                fontFamily="Poppins"
                sx={{ minWidth: 200, fontSize: "16px", color: "rgb(0,0,0,1)" }}
              >
                Amount to pay
              </Typography>
              <Typography
                fontFamily="Poppins"
                sx={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "rgb(0,0,0,1)"
                }}
              >
                50000
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1}>
              <Typography
                fontWeight={400}
                fontFamily="Poppins"
                sx={{ minWidth: 200, fontSize: "16px", color: "rgb(0,0,0,1)" }}
              >
                Last Rescharge Date
              </Typography>
              <Typography
                fontFamily="Poppins"
                sx={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "rgb(0,0,0,1)"
                }}
              >
                5 june 2025
              </Typography>
            </Stack>
          </Stack>
        </Box>
        {/* STARTING ON SECTION */}

        {/* <Box width={'100%'}>
          <CustomDatePicker
            customLabel='Starting On'
            customLabelProps={{
              fontFamily: 'Poppins !important',
              fontWeight: 600,
              fontSize: '14px',
              color: 'rgba(0, 0, 0, 1) !important'
            }}
            onlyRead
            value={formData.date}
            iconProps={{
              icon: <CalendarBlank color='black' size={20} />
            }}
            maxDate={new Date()}
            onChange={newValue =>
              setFormData(prevData => ({
                ...prevData,
                birthday: newValue
                  ? moment(newValue).format('YYYY-MM-DD')
                  : null
              }))
            }
            inputFormat='DD-MMM-YYYY'
            inputProps={{
              sx: {
                fontFamily: 'Poppins !important',
                fontWeight: 400,
                fontSize: '14px',
                color: 'rgba(0, 0, 0, 1) !important',
                '& input': {
                  fontFamily: 'Poppins !important',
                  fontWeight: 400,
                  fontSize: '14px',
                  color: 'rgba(0, 0, 0, 1) !important'
                }
              }
            }}
            InputProps={{
              sx: {
                fontFamily: 'Poppins !important',
                fontWeight: 400,
                fontSize: '14px',
                color: 'rgba(0, 0, 0, 1) !important',
                '& .MuiInputBase-input': {
                  fontFamily: 'Poppins !important',
                  fontWeight: 400,
                  fontSize: '14px',
                  color: 'rgba(0, 0, 0, 1) !important'
                }
              }
            }}
          />
        </Box> */}
        <Box width={"100%"}>
          <CustomDatePicker
            customLabel="Starting On"
            customLabelProps={{
              fontFamily: "Poppins !important",
              fontWeight: 600,
              fontSize: "14px",
              color: "rgba(0, 0, 0, 1) !important"
            }}
            onlyRead
            value={
              formData.date
                ? moment(formData.date, "YYYY-MM-DD").toDate()
                : null
            }
            iconProps={{
              icon: <CalendarBlank color="black" size={20} />
            }}
            maxDate={new Date()}
            onChange={newValue =>
              setFormData(prevData => ({
                ...prevData,
                date: newValue ? moment(newValue).format("YYYY-MM-DD") : null // ✅ updating correct field
              }))
            }
            inputFormat="DD-MMM-YYYY"
            inputProps={{
              sx: {
                fontFamily: "Poppins !important",
                fontWeight: 400,
                fontSize: "14px",
                color: "rgba(0, 0, 0, 1) !important",
                "& input": {
                  fontFamily: "Poppins !important",
                  fontWeight: 400,
                  fontSize: "14px",
                  color: "rgba(0, 0, 0, 1) !important"
                }
              }
            }}
            InputProps={{
              sx: {
                fontFamily: "Poppins !important",
                fontWeight: 400,
                fontSize: "14px",
                color: "rgba(0, 0, 0, 1) !important",
                "& .MuiInputBase-input": {
                  fontFamily: "Poppins !important",
                  fontWeight: 400,
                  fontSize: "14px",
                  color: "rgba(0, 0, 0, 1) !important"
                }
              }
            }}
          />
        </Box>

        {/* CUSTOMER DETAIL SECTION */}
        <Box sx={{ mb: 0 }}>
          <Typography
            variant="subtitle1"
            fontWeight={600}
            fontFamily="Poppins"
            sx={{ mb: 2, fontSize: "16px", color: "rgb(0,0,0,1)" }}
          >
            Customer Detail
          </Typography>

          <Stack spacing={1}>
            <Stack direction="row" spacing={1}>
              <Typography
                fontWeight={400}
                fontFamily="Poppins"
                sx={{ minWidth: 200, fontSize: "16px", color: "rgb(0,0,0,1)" }}
              >
                Name
              </Typography>
              <Typography
                fontFamily="Poppins"
                sx={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "rgb(0,0,0,1)"
                }}
              >
                Ananya Sharma
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1}>
              <Typography
                fontWeight={400}
                fontFamily="Poppins"
                sx={{ minWidth: 200, fontSize: "16px", color: "rgb(0,0,0,1)" }}
              >
                Mobile No
              </Typography>
              <Typography
                fontFamily="Poppins"
                sx={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "rgb(0,0,0,1)"
                }}
              >
                9123456789
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1}>
              <Typography
                fontWeight={400}
                fontFamily="Poppins"
                sx={{ minWidth: 200, fontSize: "16px", color: "rgb(0,0,0,1)" }}
              >
                Address
              </Typography>
              <Typography
                fontFamily="Poppins"
                sx={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "rgb(0,0,0,1)"
                }}
              >
                Flat No1207 Jaypee Wishdown, Sector 134 Noida UP, 201304
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1}>
              <Typography
                fontWeight={400}
                fontFamily="Poppins"
                sx={{ minWidth: 200, fontSize: "16px", color: "rgb(0,0,0,1)" }}
              >
                Store Name
              </Typography>
              <Typography
                fontFamily="Poppins"
                sx={{
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "rgb(0,0,0,1)"
                }}
              >
                T1-Tumbledry Delhi
              </Typography>
            </Stack>
          </Stack>
        </Box>
        {/* AMOUNT SECTION */}
        <Box sx={{ mb: 4 }}>
          <InputLabel sx={{ fontFamily: "Poppins", mb: 1 }}>
            <Typography
              fontFamily="Poppins"
              fontWeight={600}
              fontSize="14px"
              color="rgba(0, 0, 0, 1)"
            >
              Amount
            </Typography>
          </InputLabel>

          <TextField
            type="number"
            placeholder="Enter Amount"
            fullWidth
            value={formData.amount || 5000}
            onChange={handleAmountChange}
            inputProps={{
              style: {
                padding: "8px 12px",
                fontSize: "14px",
                fontFamily: "Poppins",
                color: "rgb(0,0,0,1)"
              }
            }}
            sx={{
              fontFamily: "Poppins",
              "& input": { fontFamily: "Poppins" },

              "& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button": {
                WebkitAppearance: "none",
                margin: 0
              },
              "& input[type=number]": {
                MozAppearance: "textfield"
              },

              "& .MuiOutlinedInput-root": {
                height: "50px",
                borderRadius: "8px",
                transition: "border-color 0.2s ease-in-out",
                "& fieldset": {
                  borderColor: "rgba(0,0,0,0.23)"
                },
                "&:hover fieldset": {
                  borderColor: "#E77A50"
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#E77A50"
                }
              }
            }}
          />
        </Box>
        {/* PAY AS SECTION */}
        <Box sx={{ mb: 2 }}>
          <InputLabel sx={{ fontFamily: "Poppins", mb: 1 }}>
            <Typography
              fontFamily="Poppins"
              fontWeight={600}
              fontSize="14px"
              color="rgba(0, 0, 0, 1)"
            >
              Pay As
            </Typography>
          </InputLabel>

          <Grid container spacing={2}>
            {["Cash", "QR", "Card", "Generate QR", "Send Payment Link"].map(
              (item, idx) => (
                <Grid item xs key={idx}>
                  <ButtonMui
                    buttonType={
                      selectedPayment === item ? "primary" : "tertiary"
                    }
                    fullWidth
                    // className={classes.buttonStyling}
                    sx={{
                      fontSize: "12px !important",
                      fontFamily: "Poppins",
                      fontWeight: "500 !important",
                      paddingY: 1.5,
                      paddingX: 1.5,
                      height: "42px",
                      whiteSpace: "nowrap",
                      ...(selectedPayment === item && {
                        backgroundColor: "rgba(231, 122, 80, 1)",
                        color: "#fff",
                        "&:hover": { backgroundColor: "rgba(231, 122, 80, 1)" }
                      })
                    }}
                    onClick={() => setSelectedPayment(item)}
                  >
                    {item}
                  </ButtonMui>
                </Grid>
              )
            )}
          </Grid>
        </Box>
        {/* PAYMENT NOTE SECTION */}
        <Box sx={{ mb: 2 }}>
          <InputLabel sx={{ fontFamily: "Poppins" }}>
            <Typography
              fontFamily="Poppins"
              fontWeight={700}
              fontSize="14px"
              color="rgba(0, 0, 0, 1)"
            >
              Payment Notes
            </Typography>
          </InputLabel>
          <TextField
            multiline
            minRows={1}
            maxRows={2}
            placeholder="Enter Payment Notes"
            fullWidth
            value={formData.paymentNote}
            onChange={e => {
              const value = e.target.value;
              const sanitized = value.replace(/[^a-zA-Z0-9 ]/g, "");
              handlePaymentNoteChange({ target: { value: sanitized } });
            }}
            sx={{
              fontFamily: "Poppins",
              marginTop: "6px",
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                minHeight: "50px",
                transition: "border-color 0.2s ease-in-out",
                color: "rgba(0, 0, 0, 1)",
                "& fieldset": {
                  borderColor: "rgba(0,0,0,0.23)"
                },
                "&:hover fieldset": {
                  borderColor: "#E77A50"
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#E77A50"
                }
              },
              "& textarea": {
                fontFamily: "Poppins",
                fontSize: "14px",
                padding: "-2px 12px",
                lineHeight: 1.4,
                resize: "none",
                color: "rgba(0, 0, 0, 1)"
              }
            }}
          />
        </Box>
        {/* RECEIPT CHECKBOX SECTION */}
        <Box
          display="flex"
          alignItems="center"
          // /  gap={1}
          sx={{ mt: "5px !important", ml: "-0.6rem !important" }}
        >
          <Checkbox
            checked={checked}
            onChange={e => setChecked(e.target.checked)}
            sx={{
              "& .MuiSvgIcon-root": {
                fontFamily: "Poppins",
                borderRadius: "50px"
              }
            }}
          />
          <Typography
            fontFamily="Poppins"
            fontWeight={400}
            color="text.primary"
            sx={{ fontSize: "14px", color: "rgb(0,0,0,1)" }}
          >
            Print acknowledgement receipt
          </Typography>
        </Box>
        {/* FOOTER BUTTONS SECTION */}
        <Stack
          direction="row"
          spacing={2}
          justifyContent="flex-end"
          sx={{ mt: "0.3rem !important", pb: 1 }}
        >
          <ButtonMui
            buttonType="tertiary"
            className={classes.buttonStyling}
            onClick={handleClose}
            sx={{
              fontSize: "14px !important",
              fontWeight: "700",
              fontFamily: "Poppins",
              paddingY: 1.5,
              paddingX: 3,
              minWidth: "120px",
              height: "48px",
              borderRadius: "8px",
              color: "rgb(0,0,0,1)"
            }}
          >
            Cancel
          </ButtonMui>

          <ButtonMui
            buttonType="primary"
            className={classes.buttonStyling}
            onClick={handleAssignClick}
            sx={{
              fontSize: "14px !important",
              fontFamily: "Poppins",
              fontWeight: "700",
              paddingY: 1.5,
              paddingX: 3,
              minWidth: "120px",
              height: "48px",
              borderRadius: "8px"
            }}
          >
            Assign
          </ButtonMui>
        </Stack>
        <Stack
          direction="row"
          justifyContent="center"
          alignItems="center"
          sx={{ mt: "1.5rem !important" }}
        >
          {/* Note text in the center */}
          <Typography
            sx={{
              fontSize: "14px",
              fontFamily: "Poppins",
              color: "rgb(0,0,0,1)",
              textAlign: "center"
            }}
          >
            <strong>Note:</strong> if we received the payment, package should be
            auto assigned
          </Typography>
        </Stack>
      </Stack>
    ),
    actions: () => null
  };
  const PackageDetailsDialog = {
    title: (
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          mt: 4
        }}
      >
        <Typography fontSize={"20px"} fontFamily="Poppins" fontWeight={600}>
          Package Details
        </Typography>
      </Box>
    ),
    content: () => (
      <>
        <Box
          sx={{
            border: "1px solid #ddd",
            borderRadius: "12px",
            padding: "25px 28px",
            backgroundColor: "#fff",
            boxShadow: "0px 2px 8px rgba(0,0,0,0.08)",
            marginBottom: 2
          }}
        >
          <ShadowWrapper
            html={
              '<!DOCTYPE html>\n<html lang="en">\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>Invoice</title>\n    <style>\n        * {\n            margin: 0;\n            padding: 0;\n            box-sizing: border-box;\n            font-family: Arial, sans-serif;\n        }\n        body {\n            background-color: #f8f9fa;\n            padding: 20px;\n            display: flex;\n            justify-content: center;\n        }\n        .gray-text{\n            color: gray;\n        }\n        .black-text{\n            color: #333;\n        }\n   .invoice-container::before {\n    content: "";\n    position: absolute;\n    top: 50%;\n    left: 50%;\n    transform: translate(-50%, -50%) rotate(-30deg);\n    font-size: 120px;\n    color: rgba(0, 0, 0, 0.3);\n    font-weight: normal;\n    white-space: nowrap;\n    z-index: 0;\n}\n    .invoice-container {\n    position: relative;\n    z-index: 1;\n    }\n        /* Logo and address section */\n        .header {\n            display: flex;\n            justify-content: space-between;\n            align-items: center;\n            margin-bottom: 20px;\n        }\n        .logo img {\n            max-width: 250px;\n        }\n        .company-info {\n            text-align: left;\n            font-size: 14px;\n            color: #333;\n            line-height:25px\n        }\n        .invoice-header {\n            text-align: center;\n            font-size: 14px;\n            margin-bottom: 15px;\n            color: gray;\n        }\n        .details-section {\n            display: flex;\n            justify-content: space-between;\n            align-items: center;\n            flex-wrap: wrap;\n            padding: 10px;\n            border: 1px solid #ddd;\n            border-bottom: none;\n            border-left:none;\n            border-right:none;\n            border-radius: 5px;\n            background: #f9f9f9;\n        }\n        .details-section div {\n            margin: 5px 0;\n            font-size: 14px;\n        }\n        .custom-gray {\n            color: gray;\n            margin-top: 10px;\n            }\n        .barcode-section {\n            display: flex;\n            align-items: center;\n            gap: 10px;\n        }\n        .barcode-section img {\n            max-width: 300px;\n            height: 70px;\n        }\n        table {\n            width: 100%;\n            border-collapse: collapse;\n            margin-top: 5px;\n        }\n        th, td {\n            border: 1px solid #ddd;\n            padding: 8px;\n            text-align: center;\n            font-size: 14px;\n        }\n        th {\n            background-color: #f1f1f1;\n            font-weight: bold;\n        }\n        /* Align CGST, SGST, Subtotal, and Discount in a row */\n        .totals-row {\n            display: flex;\n            justify-content: space-between;\n            padding: 15px;\n            font-size: 14px;\n            border: 1px solid #ddd;\n            border-top: none;\n        }\n        /* Bottom section in a row */\n        .bottom-section {\n            display: flex;\n            justify-content: space-between;\n            align-items: flex-start;\n            margin-top: 20px;\n        }\n        .terms-section {\n            width: 60%;\n            font-size: 12px;\n            color: #555;\n        }\n        .sub-terms{\n        line-height: 1rem;\n        }\n        .due-section {\n            width: 35%;\n            text-align: right;\n            font-size: 14px;\n        }\n        .payment-details{\n            display: flex;\n            flex-direction: column;\n            gap: 5px;\n            margin-left: 10px;\n            margin-bottom: 10px;\n            font-size: 14px;\n            \n        }\n        @media print {\n            body {\n                background: none;\n                padding: 0;\n            }\n            .invoice-container {\n                box-shadow: none;\n                border: none;\n            }\n        }\n    </style>\n</head>\n<body>\n    <div class="invoice-container">\n        <!-- Logo and Address -->\n        <div class="header">\n            <div class="logo">\n                <img src="https://wonderchef-media.farziengineer.co/hosted/logoImage-476113f17f13.png" alt="Company Logo">\n            </div>\n            <div class="company-info">\n                <strong>Tumbledry</strong><br>\n               <div class="gray-text">\n                 M/S Tumbledry Solutions Private Limited<br>\n                Shop 42, 1st Floor, Gardenia Glory, sec-46, Noida<br>\n                8080809334\n                </div>\n            </div>\n        </div>\n\n        <div class="invoice-header">\n            Tax Invoice GST Number: <strong class="black-text">7GJFCV5701B327</strong>\n        </div>\n        <div class="details-section">\n            <div>\n                <strong>20429</strong>\n            </div>\n            <div class="barcode-section">\n                <img src="https://wonderchef-media.farziengineer.co/hosted/barcodeImage-7119197981c0.png" alt="Barcode">\n            </div>\n            <div>\n                <strong>Gabbar Singh - 7465867587</strong> <br>\n               <span class="gray-text"> </span> <br>\n                Place of Supply: <span class="gray-text"> Uttar Pradesh </span>\n            </div>\n        </div>\n        <div class="details-section">\n            <div><strong>INR: 223.5 (This Order)</strong> </div>\n            <div><strong>INR: 0 Given (Advance)</strong> </div>\n            <div><strong>INR: 223.5 Due (Balance Due)</strong></div>\n        </div>        \n        <div class="payment-details">\n            \n        </div>\n        <div class="details-section">\n            <div>Total Pcs: 1</div>\n            <div>Advance Balance: 0</div>\n            <div>Delivery Date & Time: 28/08/25 at 07:38 AM (Thursday)</div>\n        </div>\n        <table>\n            <thead>\n                <tr>\n                    <th>S.NO</th>\n                    <th>PARTICULAR</th>\n                    <th>SERVICE</th>\n                    <th>QTY</th>\n                    <th>RATE</th>\n                    <th>AMOUNT</th>\n                    <th>DIS</th>\n                    <th>TOTAL</th>\n                </tr>\n            </thead>\n            <tbody>\n                \n                <tr>\n                    <td>1</td>\n                    <td>Men-Xbox fold</td>\n                    <td>Dry Cleaning (C01)</td>\n                    <td>1</td>\n                    <td>150.0</td>\n                    <td>₹150.0</td>\n                    <td>₹0.0</td>\n                    <td>₹150.0</td>\n                </tr>\n                \n            </tbody>\n        </table>\n        <!-- Row-based totals -->\n        <div class="totals-row">\n            <div>CGST: ₹11.41+SGST:₹11.41=₹22.32</div>\n            \n                <div class="gray-text">Express delivery:73.50</div>\n            \n            <div class="gray-text">SUBTOTAL 223.5</div>\n            \n            \n            <div class="gray-text">223.5</div>\n        </div>\n        <!-- Bottom section in a row -->\n        <div class="bottom-section">\n            <div class="terms-section">\n                <div class="sub-terms">\n                <strong>Booked By: Super Admin</strong><br><br>\n                <h3 class="gray-text">Terms & Conditions</h3><br>\n                </div>\n                Get complete protection against any damages/loss. Get up to 10 times the order value of the item as compensation. Applicable only for the orders placed through Tumbledry App. For detailed Terms & Conditions, refer to our website www.tumbledry.in.\n            </div>\n            <div class="due-section">\n                <!-- <div>Round Off: 0.5</div> -->\n                <div>Due (This Order): 223.5</div>\n            </div>\n        </div>\n    </div>\n</body>\n</html>'
            }
          />
        </Box>

        <Stack
          direction="row"
          spacing={1}
          justifyContent="flex-end"
          sx={{ pt: 2 }}
        >
          <ButtonMui
            buttonType="tertiary"
            className={classes.buttonStyling}
            onClick={() => {
              setOpenDialog({
                enable: true,
                dialog: "paymentFailed",
                props: { packageData: openDialog.props?.packageData || {} }
              });
            }}
            sx={{
              fontSize: "14px",
              fontWeight: "700",
              paddingY: 1.5,
              paddingX: 2,
              fontFamily: "Poppins",
              minWidth: "110px",
              height: "43px"
            }}
          >
            Failed
          </ButtonMui>
          <ButtonMui
            buttonType="tertiary"
            className={classes.buttonStyling}
            onClick={() => {
              setOpenDialog({
                enable: true,
                dialog: "paymentSuccess",
                props: { packageData: openDialog.props?.packageData || {} }
              });
            }}
            sx={{
              fontSize: "14px",
              fontWeight: "700",
              paddingY: 1.5,
              paddingX: 2,
              fontFamily: "Poppins",
              minWidth: "110px",
              height: "43px"
            }}
          >
            Close
          </ButtonMui>

          <ButtonMui
            buttonType="tertiary"
            className={classes.buttonStyling}
            sx={{
              fontSize: "14px",
              fontWeight: "700",
              paddingY: 1.5,
              paddingX: 2,
              fontFamily: "Poppins",
              minWidth: "110px",
              height: "43px"
            }}
          >
            Download
          </ButtonMui>

          <ButtonMui
            buttonType="primary"
            className={classes.buttonStyling}
            onClick={() => {
              window.print();
            }}
            sx={{
              fontSize: "14px",
              fontWeight: "600",
              paddingY: 1.5,
              paddingX: 2,
              fontFamily: "Poppins",
              minWidth: "110px",
              height: "43px",
              backgroundColor: "rgba(231, 122, 80, 1)",
              "&:hover": { backgroundColor: "rgba(231, 122, 80, 1)" }
            }}
          >
            Print
          </ButtonMui>
        </Stack>
      </>
    ),
    actions: () => null
  };

  const PaymentSuccessDialog = {
    title: null,
    content: () => (
      <Box sx={{ textAlign: "center", py: 0, fontFamily: "Poppins" }}>
        <Box
          sx={{
            width: 130,
            height: 130,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mx: "auto",
            mb: 1
          }}
        >
          <DotTick />
        </Box>

        <Typography
          fontSize={"20px"}
          fontWeight={600}
          gutterBottom
          sx={{ fontFamily: "Poppins" }}
        >
          Payment Received Successfully
        </Typography>

        <Typography
          fontSize={"14px"}
          fontWeight={400}
          color="text.secondary"
          gutterBottom
          sx={{ fontFamily: "Poppins", color: "rgba(50, 49, 48, 1)" }}
        >
          Payment for your order received successfully
        </Typography>

        <Typography
          variant="body1"
          fontWeight={800}
          sx={{
            color: "rgba(231, 122, 80, 1)",
            mt: 1,
            fontSize: "16px",
            fontFamily: "Poppins"
          }}
        >
          Package Id : PKS111502
        </Typography>

        <ButtonMui
          buttonType="primary"
          className={classes.buttonStyling}
          sx={{
            backgroundColor: "rgba(231, 122, 80, 1)",
            "&:hover": { backgroundColor: "rgba(231, 122, 80, 1)" },
            mt: 2,
            mb: 0.7,
            px: 4,
            fontSize: "14px !important",
            lineHeight: 1.3,
            fontWeight: 600,
            minWidth: "146px",
            minHeight: "45px",
            borderRadius: "10px",
            fontFamily: "Poppins"
          }}
          onClick={handleClose}
        >
          Back to home
        </ButtonMui>
      </Box>
    ),
    actions: () => null
  };
  const PaymentFailedDialog = {
    title: null,
    content: () => (
      <Box sx={{ textAlign: "center", py: 0, fontFamily: "Poppins" }}>
        <Box
          sx={{
            width: 130,
            height: 130,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mx: "auto",
            mb: -1
          }}
        >
          <FailedTick />
        </Box>

        <Typography
          fontSize={"20px"}
          fontWeight={600}
          gutterBottom
          sx={{ fontFamily: "Poppins" }}
        >
          Payment error
        </Typography>

        <Typography
          fontSize={"14px"}
          fontWeight={400}
          color="text.secondary"
          gutterBottom
          sx={{ fontFamily: "Poppins", color: "rgba(50, 49, 48, 1)" }}
        >
          It seems we have not recieved money
        </Typography>

        <ButtonMui
          buttonType="primary"
          className={classes.buttonStyling}
          sx={{
            backgroundColor: "rgba(231, 122, 80, 1)",
            "&:hover": { backgroundColor: "rgba(231, 122, 80, 1)" },
            mt: 3,
            px: 4,
            fontSize: "14px !important",
            lineHeight: 1.3,
            fontWeight: 600,
            minWidth: "146px",
            minHeight: "45px",
            borderRadius: "10px",
            fontFamily: "Poppins"
          }}
          onClick={handleClose}
        >
          Back to home
        </ButtonMui>
      </Box>
    ),
    actions: () => null
  };

  const SavingDialog = {
    title: null,
    content: () => {
      const orders = openDialog?.props?.orders ?? [
        {
          date: "22nd July 24",
          service: "Dryclean",
          saved: "₹200",
          total: "₹1000",
          afterSaving: "₹800",
          orderNo: "#111362"
        },
        {
          date: "23rd July 24",
          service: "Carpet Cleaning",
          saved: "₹200",
          total: "₹1200",
          afterSaving: "₹1000",
          orderNo: "#111363"
        },
        {
          date: "25th July 24",
          service: "Carpet Cleaning",
          saved: "₹400",
          total: "₹1800",
          afterSaving: "₹1400",
          orderNo: "#111364"
        },
        {
          date: "28th July 24",
          service: "Carpet Cleaning",
          saved: "₹200",
          total: "₹1000",
          afterSaving: "₹800",
          orderNo: "#111365"
        }
      ];

      return (
        <Box sx={{ fontFamily: "Poppins" }}>
          {/* Header */}
          <Typography
            fontSize={"20px"}
            sx={{
              fontWeight: 600,
              mb: 1,
              textAlign: "left",
              fontFamily: "Poppins",
              color: "rgba(0,0,0,1)"
            }}
          >
            Package Savings For 50000_with 30% discount ( Last 12 month data to
            be send )
          </Typography>

          {/* Outer Box */}
          <Box
            sx={{
              backgroundColor: "rgba(246, 246, 246, 1)",
              borderRadius: "16px",
              border: "1px solid rgba(220, 223, 228, 1)",
              maxHeight: "660px",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              p: 2,
              fontFamily: "Poppins"
            }}
          >
            {/* Preview Title */}
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 600,
                mb: 2,
                fontFamily: "Poppins",
                color: "rgba(0,0,0,1)"
              }}
            >
              Preview
            </Typography>

            {/* Inner Bill Card */}
            <Box
              sx={{
                backgroundColor: "#fff",
                borderRadius: "12px",
                border: "1px solid rgba(220, 223, 228, 1)",
                width: "330px",
                p: 2,
                fontFamily: "Poppins"
              }}
            >
              {orders.map((order, index) => (
                <Box
                  key={index}
                  sx={{
                    pb: 1.5,
                    mb: 2,
                    fontFamily: "Poppins"
                  }}
                >
                  {/* Row 1: Date & Order # */}
                  <Stack direction="row" justifyContent="space-between">
                    <Typography
                      sx={{
                        fontSize: "10px",
                        fontWeight: 600,
                        fontFamily: "Poppins",
                        color: "rgba(0,0,0,1)"
                      }}
                    >
                      Date : {order.date}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "10px",
                        fontWeight: 600,
                        fontFamily: "Poppins",
                        color: "rgba(0,0,0,1)"
                      }}
                    >
                      Order #: {order.orderNo}
                    </Typography>
                  </Stack>

                  {/* Row 2: Service */}
                  <Typography
                    sx={{
                      fontSize: "12px",
                      fontWeight: 600,
                      mt: 0.5,
                      color: "rgba(0,0,0,1)",
                      textAlign: "left",
                      fontFamily: "Poppins"
                    }}
                  >
                    {order.service}
                  </Typography>

                  {/* Row 3: Saved */}
                  <Typography
                    sx={{
                      fontSize: "16px",
                      fontWeight: 400,
                      color: "rgba(0,0,0,1)",
                      mt: 0.5,
                      textAlign: "left",
                      fontFamily: "Poppins"
                    }}
                  >
                    Saved{" "}
                    <span
                      style={{
                        color: "rgba(0,0,0,1)",
                        fontWeight: 700,
                        fontFamily: "Poppins"
                      }}
                    >
                      {order.saved}
                    </span>
                  </Typography>

                  {/* Row 4: Total vs After Saving */}
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    sx={{ mt: 0.5, fontFamily: "Poppins" }}
                  >
                    <Typography
                      sx={{
                        fontSize: "10px",
                        fontWeight: 600,
                        fontFamily: "Poppins",
                        color: "rgba(0,0,0,1)"
                      }}
                    >
                      Total Amount : {order.total}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "10px",
                        fontWeight: 600,
                        fontFamily: "Poppins",
                        color: "rgba(0,0,0,1)"
                      }}
                    >
                      After Saving : {order.afterSaving}
                    </Typography>
                  </Stack>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      );
    },
    actions: () => (
      <Stack
        direction="row"
        sx={{
          mt: "0.7rem !important",
          pb: 1,
          width: "100%",
          fontFamily: "Poppins"
        }}
      >
        {/* Left button */}
        <Box sx={{ flex: 1, display: "flex", justifyContent: "flex-start" }}>
          <ButtonMui
            buttonType="tertiary"
            // className={classes.buttonStyling}
            onClick={handleClose}
            sx={{
              fontSize: "14px !important",
              fontWeight: "600 !important",
              fontFamily: "Poppins",
              padding: "12px 24px",
              minWidth: "120px",
              height: "45px",
              borderRadius: "8px",
              color: "rgba(0,0,0,1)"
            }}
          >
            Go Back
          </ButtonMui>
        </Box>

        {/* Right button */}
        <Box sx={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
          <ButtonMui
            buttonType="primary"
            className={classes.buttonStyling}
            onClick={() => {
              handleClose();
            }}
            sx={{
              fontSize: "12px  !important",
              fontFamily: "Poppins",
              fontWeight: "600",
              padding: "12px 27px",
              minWidth: "210px !important",
              height: "45px",
              borderRadius: "8px"
            }}
          >
            Send to Customer Whatsapp
          </ButtonMui>
        </Box>
      </Stack>
    )
  };

  const StatementDialog = {
    title: null,
    content: () => {
      const orders = openDialog?.props?.orders ?? [
        {
          date: "22nd July 24",
          service: "Dry clean",
          type: "credit",
          amount: "+₹1000",
          walletBalance: "₹1000",
          rechargeId: "#T11362",
          items: "04"
        },
        {
          date: "22nd July 24",
          service: "Laundry",
          type: "debit",
          amount: "-₹200",
          walletBalance: "₹800",
          orderId: "#T11362",
          items: "04"
        },
        {
          date: "22nd July 24",
          service: "Carpet Cleaning",
          type: "debit",
          amount: "-₹200",
          walletBalance: "₹600",
          orderId: "#T11362",
          items: "04"
        },
        {
          date: "22nd July 24",
          service: "Laundry",
          type: "debit",
          amount: "-₹200",
          walletBalance: "₹400",
          orderId: "#T11362",
          items: "04"
        },
        {
          date: "22nd July 24",
          service: "Laundry",
          type: "debit",
          amount: "-₹200",
          walletBalance: "₹400",
          orderId: "#T11362",
          items: "04"
        }
      ];

      return (
        <Box>
          {/* Header */}
          <Typography
            fontSize={"20px"}
            sx={{
              fontWeight: 600,
              mb: 1,
              textAlign: "left",
              fontFamily: "Poppins",
              color: "rgba(0,0,0,1)"
            }}
          >
            Package Statement For 50000_with 30% discount ( Last 12 month data
            to be send )
          </Typography>

          {/* Outer Box */}
          <Box
            sx={{
              backgroundColor: "rgba(246, 246, 246, 1)",
              borderRadius: "16px",
              border: "1px solid rgba(220, 223, 228, 1)",
              maxHeight: "660px",
              overflowY: "hidden",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              p: 2,
              fontFamily: "Poppins"
            }}
          >
            {/* Preview Title */}
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 600,
                mb: 2,
                fontFamily: "Poppins",
                color: "rgba(0,0,0,1)"
              }}
            >
              Preview
            </Typography>

            {/* Inner Bill Card */}
            <Box
              sx={{
                backgroundColor: "#fff",
                borderRadius: "12px",
                border: "1px solid rgba(220, 223, 228, 1)",
                width: "330px",
                p: 2,
                fontFamily: "Poppins"
              }}
            >
              {orders.map((order, index) => (
                <Box
                  key={index}
                  sx={{
                    pb: 1.5,
                    mb: index !== orders.length - 1 ? 1.5 : 0,
                    fontFamily: "Poppins"
                  }}
                >
                  {/* Row 1: Date & Amount (+/-) */}
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Typography
                      sx={{
                        fontSize: "12px",
                        fontWeight: 600,
                        fontFamily: "Poppins",
                        color: "rgba(0,0,0,1)"
                      }}
                    >
                      Date : {order.date}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "16px",
                        fontWeight: 700,
                        color: "rgba(0,0,0,1)",
                        fontFamily: "Poppins"
                      }}
                    >
                      {order.amount}
                    </Typography>
                  </Stack>

                  {/* Row 2: Service */}
                  <Typography
                    sx={{
                      fontSize: "10px",
                      fontWeight: 600,
                      mt: 0.5,
                      color: "rgba(0,0,0,1)",
                      textAlign: "left",
                      fontFamily: "Poppins"
                    }}
                  >
                    {order.service}
                  </Typography>

                  {/* Row 3: Recharge / Order Details */}
                  {order.type === "credit" ? (
                    <Box sx={{ mt: 0.5 }}>
                      {/* Label Row */}
                      <Grid container>
                        <Grid item xs={4}>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: 400,
                              fontFamily: "Poppins",
                              color: "rgba(0,0,0,1)",
                              whiteSpace: "nowrap", // 🔹 prevent text wrapping
                              overflow: "hidden"
                            }}
                          >
                            Recharge ID :
                          </Typography>
                        </Grid>
                        <Grid item xs={4}>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: 400,
                              fontFamily: "Poppins",
                              color: "rgba(0,0,0,1)"
                            }}
                          >
                            Items :
                          </Typography>
                        </Grid>
                      </Grid>

                      {/* Value Row */}
                      <Grid container wrap="nowrap">
                        <Grid item xs={4}>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: 400,
                              fontFamily: "Poppins",
                              color: "rgba(0,0,0,1)"
                            }}
                          >
                            {order.rechargeId}
                          </Typography>
                        </Grid>
                        <Grid item xs={2}>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: 400,
                              fontFamily: "Poppins",
                              color: "rgba(0,0,0,1)"
                            }}
                          >
                            {order.items}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography
                            sx={{
                              fontSize: "10px",
                              fontWeight: 600,
                              mt: 0.5,
                              textAlign: "right",
                              fontFamily: "Poppins",
                              color: "rgba(0,0,0,1)"
                            }}
                          >
                            Wallet Balance : {order.walletBalance}
                          </Typography>
                        </Grid>
                      </Grid>
                    </Box>
                  ) : (
                    <Box sx={{ mt: 0.5 }}>
                      {/* Label Row */}
                      <Grid container>
                        <Grid item xs={4}>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: 400,
                              fontFamily: "Poppins",
                              color: "rgba(0,0,0,1)"
                            }}
                          >
                            Order ID :
                          </Typography>
                        </Grid>
                        <Grid item xs={4}>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: 400,
                              fontFamily: "Poppins",
                              color: "rgba(0,0,0,1)"
                            }}
                          >
                            Items :
                          </Typography>
                        </Grid>
                      </Grid>

                      {/* Value Row */}
                      <Grid container>
                        <Grid item xs={4}>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: 400,
                              fontFamily: "Poppins",
                              color: "rgba(0,0,0,1)"
                            }}
                          >
                            {order.orderId}
                          </Typography>
                        </Grid>
                        <Grid item xs={2}>
                          <Typography
                            sx={{
                              fontSize: "12px",
                              fontWeight: 400,
                              fontFamily: "Poppins",
                              color: "rgba(0,0,0,1)"
                            }}
                          >
                            {order.items}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography
                            sx={{
                              fontSize: "10px",
                              fontWeight: 600,
                              mt: 0.5,
                              textAlign: "right",
                              fontFamily: "Poppins",
                              color: "rgba(0,0,0,1)"
                            }}
                          >
                            Wallet Balance : {order.walletBalance}
                          </Typography>
                        </Grid>
                      </Grid>
                    </Box>
                  )}
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      );
    },
    actions: () => (
      <Stack
        direction="row"
        sx={{
          mt: "0.7rem !important",
          pb: 1,
          width: "100%",
          fontFamily: "Poppins"
        }}
      >
        {/* Left button */}
        <Box sx={{ flex: 1, display: "flex", justifyContent: "flex-start" }}>
          <ButtonMui
            buttonType="tertiary"
            // className={classes.buttonStyling}
            onClick={handleClose}
            sx={{
              fontSize: "14px !important",
              fontWeight: "600 !important",
              fontFamily: "Poppins",
              padding: "12px 24px",
              minWidth: "120px",
              height: "45px",
              borderRadius: "8px",
              color: "rgba(0,0,0,1)"
            }}
          >
            Go Back
          </ButtonMui>
        </Box>

        {/* Right button */}
        <Box sx={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
          <ButtonMui
            buttonType="primary"
            className={classes.buttonStyling}
            onClick={() => {
              handleClose();
            }}
            sx={{
              fontSize: "12px !important",
              fontFamily: "Poppins",
              fontWeight: "600",
              padding: "12px 27px",
              minWidth: "210px !important",
              height: "45px",
              borderRadius: "8px"
            }}
          >
            Send to Customer Whatsapp
          </ButtonMui>
        </Box>
      </Stack>
    )
  };

  const renderDialogProps = () => {
    switch (openDialog?.dialog) {
      case "payment":
        return PaymentDialog;
      case "packageDetails":
        return PackageDetailsDialog;
      case "paymentSuccess":
        return PaymentSuccessDialog;
      case "paymentFailed":
        return PaymentFailedDialog;
      case "statement":
        return StatementDialog;
      case "saving":
        return SavingDialog;
      default:
        return {
          title: null,
          content: () => null,
          actions: () => null
        };
    }
  };

  const getDialogStyles = () => {
    switch (openDialog?.dialog) {
      case "payment":
        return {
          "& .MuiPaper-root": {
            borderRadius: "20px",
            border: "2px solid #E7E7E7",
            minWidth: { md: "47rem" },
            minHeight: "85vh",
            maxHeight: "85vh",
            display: "flex",
            flexDirection: "column",

            "@media (min-width:2560px) and (min-height:1600px)": {
              height: "70vh",
              maxHeight: "70vh",
              minHeight: "70vh"
            }
          },
          "& .MuiDialogContent-root": {
            flex: 1,
            overflowY: "auto",
            padding: "1.5rem",
            maxHeight: "85vh"
          },
          "& .MuiDialogActions-root": {
            padding: "4rem"
          }
        };
      case "packageDetails":
        return {
          "& .MuiPaper-root": {
            borderRadius: "20px",
            border: "2px solid #E7E7E7",
            minWidth: { md: "48rem" },
            minHeight: "40vh",
            maxHeight: "90vh",
            display: "flex",
            flexDirection: "column"
          },
          "& .MuiDialogContent-root": {
            flex: 1,
            overflowY: "auto",
            padding: "1.5rem",
            maxHeight: "85vh"
          },
          "& .MuiDialogActions-root": {
            padding: "1rem"
          }
        };
      case "paymentSuccess":
        return {
          "& .MuiPaper-root": {
            borderRadius: "24px",
            border: "2px solid #E7E7E7",
            width: "480px",
            maxWidth: "499px",
            height: "auto",
            minHeight: "unset",
            maxHeight: "80vh",
            display: "flex",
            flexDirection: "column",
            p: 0
          },
          "& .MuiDialogContent-root": {
            flex: "unset",
            overflowY: "visible",
            padding: "1.5rem"
          },
          "& .MuiDialogActions-root": {
            padding: "1rem"
          }
        };
      case "paymentFailed":
        return {
          "& .MuiPaper-root": {
            borderRadius: "20px",
            border: "2px solid #E7E7E7",
            width: "330px",
            height: "320px",
            display: "flex",
            flexDirection: "column",
            p: 0
          },
          "& .MuiDialogContent-root": {
            flex: 1,
            overflowY: "visible",
            padding: "0.2rem"
          },
          "& .MuiDialogActions-root": {
            padding: "0.5rem"
          }
        };
      case "saving":
        return {
          "& .MuiPaper-root": {
            borderRadius: "20px",
            border: "2px solid #E7E7E7",
            minWidth: { md: "58rem", xs: "98%" },
            height: "85vh",
            maxHeight: "95vh",
            display: "flex",
            flexDirection: "column",
            padding: { xs: "0.5rem 0.2rem" },
            boxSizing: "border-box",

            // 👇 Apply only on 1024x1366 screens
            "@media (width:1024px) and (height:1366px)": {
              height: "55vh",
              maxHeight: "55vh"
            },
            "@media (width:768px) and (height:1024px)": {
              height: "70vh",
              maxHeight: "70vh"
            },
            "@media (width:820px) and (height:1180px)": {
              height: "65vh",
              maxHeight: "65vh"
            },
            "@media (width:2560px) and (height:1600px)": {
              height: "46vh",
              maxHeight: "46vh"
            }
          },
          "& .MuiDialogContent-root": {
            flex: 1,
            overflowY: "auto",
            padding: "1rem 1.5rem",
            maxHeight: "100%"
          },
          "& .MuiDialogActions-root": {
            padding: "0.75rem 1.5rem",
            justifyContent: "flex-end"
          }
        };

      case "statement":
        return {
          "& .MuiPaper-root": {
            borderRadius: "20px",
            border: "2px solid #E7E7E7",
            minWidth: { md: "60rem", xs: "97%" },
            maxWidth: "95vw",
            height: "85vh",
            maxHeight: "95vh",
            display: "flex",
            flexDirection: "column",
            padding: { xs: "0.5rem 0.5rem" }, // ✅ adds inner padding instead of margin
            boxSizing: "border-box", // ✅ ensures padding doesn't push content out

            "@media (width:1024px) and (height:1366px)": {
              height: "55vh",
              maxHeight: "55vh"
            },
            "@media (width:768px) and (height:1024px)": {
              height: "70vh",
              maxHeight: "70vh"
            },
            "@media (width:820px) and (height:1180px)": {
              height: "65vh",
              maxHeight: "65vh"
            },
            "@media (width:2560px) and (height:1600px)": {
              height: "46vh",
              maxHeight: "46vh"
            }
          },
          "& .MuiDialogContent-root": {
            flex: 1,
            overflowY: "auto",
            padding: { xs: "1rem", sm: "1.5rem" },
            maxHeight: "100%"
          },
          "& .MuiDialogActions-root": {
            padding: "0.75rem 1.5rem",
            justifyContent: "flex-end"
          }
        };
      default:
        return {};
    }
  };

  return (
    <CustomDialogMui
      open={openDialog?.enable}
      actions={renderDialogProps().actions()}
      title={renderDialogProps().title}
      handleClose={handleClose}
      sx={{
        ...getDialogStyles()
        // ...openDialog.props?.dialogStyles
      }}
    >
      {renderDialogProps().content()}
    </CustomDialogMui>
  );
};

export default ViewAndAssignPopUp;
