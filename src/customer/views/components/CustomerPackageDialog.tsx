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
import { useRef } from "react";
import Checkbox from "@saleor/components/Checkbox";
import ShadowWrapper from "@saleor/components/ShadowWrapper";
import FilterSelectMui from "@saleor/components/FilterSelect/CommonFilter";
import DotTick from "../../../_assets/svgIcons/DotTick";

interface OpenDialogProps {
  enable: boolean;
  title?: string | null;
  message?: string | null | ReactNode;
  dialog: string | null;
  submit?: () => void;
  closeDialog?: () => void;
  props?: Record<string, any>;
}

interface CustomerPackageDialogProps {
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

const CustomerPackageDialog: React.FC<CustomerPackageDialogProps> = ({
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

  const handlePaymentNoteChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, paymentNote: e.target.value }));
  };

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
      <Typography fontFamily="Poppins" fontWeight={600} fontSize="20px">
        Assign Package
      </Typography>
    ),
    content: () => (
      <Stack spacing={4} sx={{ fontFamily: "Poppins" }}>
        <Box>
          <Typography
            variant="subtitle1"
            fontWeight={500}
            fontFamily="Poppins"
            sx={{ fontSize: "16px", mb: 2 }}
          >
            PACKAGE DETAILS
          </Typography>
          <Typography
            variant="subtitle1"
            fontWeight={700}
            fontFamily="Poppins"
            sx={{ fontSize: "14px", mb: 2 }}
          >
            PKS11502
          </Typography>

          <Stack spacing={1} mt={2}>
            <Stack direction="row" spacing={1}>
              <Typography
                fontWeight={600}
                fontFamily="Poppins"
                sx={{ minWidth: 200, fontSize: "16px" }}
              >
                Package Name
              </Typography>
              <Typography fontFamily="Poppins" sx={{ fontSize: "16px" }}>
                50000_with 30% Discount
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1}>
              <Typography
                fontWeight={600}
                fontFamily="Poppins"
                sx={{ minWidth: 200, fontSize: "16px" }}
              >
                Description
              </Typography>
              <Typography fontFamily="Poppins" sx={{ fontSize: "16px" }}>
                50000_with 30% Discount On All Services
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1}>
              <Typography
                fontWeight={600}
                fontFamily="Poppins"
                sx={{ minWidth: 200, fontSize: "16px" }}
              >
                Wallet Balance
              </Typography>
              <Typography fontFamily="Poppins" sx={{ fontSize: "16px" }}>
                5000
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1}>
              <Typography
                fontWeight={600}
                fontFamily="Poppins"
                sx={{ minWidth: 200, fontSize: "16px" }}
              >
                Duration
              </Typography>
              <Typography fontFamily="Poppins" sx={{ fontSize: "16px" }}>
                Unlimited
              </Typography>
            </Stack>
          </Stack>
        </Box>

        {/* STARTING ON SECTION */}
        <Box sx={{ mb: 4 }}>
          <InputLabel sx={{ fontFamily: "Poppins", mb: 1 }}>
            <Typography
              fontFamily="Poppins"
              fontWeight={600}
              fontSize="14px"
              color="rgba(50, 49, 48, 1)"
            >
              Starting On
            </Typography>
          </InputLabel>

          <TextField
            inputRef={inputRef}
            type="date"
            placeholder="Date"
            fullWidth
            value={formData.startDate || new Date().toISOString().split("T")[0]}
            onChange={handleStartDateChange}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={handleOpenCalendar}
                    sx={{
                      color: "black",
                      "&:hover": { color: "black" }
                    }}
                  >
                    <CalendarBlank size={20} />
                  </IconButton>
                </InputAdornment>
              )
            }}
            inputProps={{
              style: {
                padding: "8px 12px",
                fontSize: "14px",
                fontFamily: "Poppins"
              }
            }}
            sx={{
              fontFamily: "Poppins",
              "& input": { fontFamily: "Poppins" },
              "& input::-webkit-calendar-picker-indicator": {
                display: "none",
                WebkitAppearance: "none"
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

        {/* CUSTOMER DETAIL SECTION */}
        <Box sx={{ mb: 0 }}>
          <Typography
            variant="subtitle1"
            fontWeight={600}
            fontFamily="Poppins"
            sx={{ mb: 2, fontSize: "16px" }}
          >
            Customer Detail
          </Typography>

          <Stack spacing={1}>
            <Stack direction="row" spacing={1}>
              <Typography
                fontWeight={600}
                fontFamily="Poppins"
                sx={{ minWidth: 200, fontSize: "16px" }}
              >
                Name
              </Typography>
              <Typography fontFamily="Poppins" sx={{ fontSize: "16px" }}>
                Ananya Sharma
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1}>
              <Typography
                fontWeight={600}
                fontFamily="Poppins"
                sx={{ minWidth: 200, fontSize: "16px" }}
              >
                Mobile No
              </Typography>
              <Typography fontFamily="Poppins" sx={{ fontSize: "16px" }}>
                9123456789
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1}>
              <Typography
                fontWeight={600}
                fontFamily="Poppins"
                sx={{ minWidth: 200, fontSize: "16px" }}
              >
                Address
              </Typography>
              <Typography fontFamily="Poppins" sx={{ fontSize: "16px" }}>
                Flat No1207 Jaypee Wishdown, Sector 134 Noida UP, 201304
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1}>
              <Typography
                fontWeight={600}
                fontFamily="Poppins"
                sx={{ minWidth: 200, fontSize: "16px" }}
              >
                Store Name
              </Typography>
              <Typography fontFamily="Poppins" sx={{ fontSize: "16px" }}>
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
              color="rgba(50, 49, 48, 1)"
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
                fontFamily: "Poppins"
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
              color="rgba(50, 49, 48, 1)"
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
                    className={classes.buttonStyling}
                    sx={{
                      fontSize: "0.75rem",
                      fontFamily: "Poppins",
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
              fontWeight={600}
              fontSize="14px"
              color="rgba(50, 49, 48, 1)"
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
            onChange={handlePaymentNoteChange}
            sx={{
              fontFamily: "Poppins",
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                minHeight: "50px",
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
              },
              "& textarea": {
                fontFamily: "Poppins",
                fontSize: "14px",
                padding: "-2px 12px",
                lineHeight: 1.4,
                resize: "none"
              }
            }}
          />
        </Box>

        {/* RECEIPT CHECKBOX SECTION */}
        <Box
          display="flex"
          alignItems="center"
          // /  gap={1}
          sx={{  mt: "5px !important", ml: "-0.6rem !important" }}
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
            sx={{ fontSize: "14px" }}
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
              fontSize: "14px",
              fontWeight: "700",
              fontFamily: "Poppins",
              paddingY: 1.5,
              paddingX: 3,
              minWidth: "120px",
              height: "48px",
              borderRadius: "8px"
            }}
          >
            Cancel
          </ButtonMui>

          <ButtonMui
            buttonType="primary"
            className={classes.buttonStyling}
            onClick={handleAssignClick}
            sx={{
              fontSize: "14px",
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
            fontSize: "1rem !important",
            lineHeight: 1.3,
            fontWeight: 500,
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

  const renderDialogProps = () => {
    switch (openDialog?.dialog) {
      case "payment":
        return PaymentDialog;
      case "packageDetails":
        return PackageDetailsDialog;
      case "paymentSuccess":
        return PaymentSuccessDialog;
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
            minHeight: "95vh",
            maxHeight: "95vh",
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

        return {
          "& .MuiPaper-root": {
            borderRadius: "24px",
            border: "2px solid #E7E7E7",
            width: "499px",
            height: "440px",
            display: "flex",
            flexDirection: "column",
            p: 3
          },
          "& .MuiDialogContent-root": {
            flex: 1,
            overflowY: "auto",
            padding: "1.5rem"
          },
          "& .MuiDialogActions-root": {
            padding: "1rem"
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

export default CustomerPackageDialog;
