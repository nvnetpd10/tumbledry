import React from "react";
import { Typography } from "@mui/material";

export const CarpetLengthKey = "Length";
export const CarpetBreadthKey = "Breadth";
export const WidthKey = "Width";
export const NumberOfPanel = "Number of Panels";
export const PricePerPanel = "Price Per Panel";
export const CarpetAreaKey = "Area";
export const CarpetAreaPriceKey = "Price/Sq.ft";
export const CARPET_SERVICE = "carpet";
export const CreateOrderPath = "/create-orders";
export const CURTAIN_SERVICE = "curtain";
export const CURTAIN_DOOR = "curtain-door";
export const CURTAIN_WINDOW = "curtain-window";

export const SERVICESLUG = {
  CLEANING: "cleaning",
  LAUNDRY: "laundry",
  CARPET: "carpet",
  SHOES: "shoes",
  STEMIRON: "steam-iron",
  CURTAIN: "curtain"
};

export const CURTAINDOORSERVICE = [
  { field: "Number of Panels", suffix: "", required: true },
  { field: "Price Per Panel", suffix: "", required: true }
  // { field: "Length", suffix: "", required: true },
  // { field: "Width", suffix: "", required: true }
];

export const CURTAINWINDOWSERVICE = [
  { field: "Number of Panels", suffix: "", required: true },
  { field: "Price Per Panel", suffix: "", required: true },
  { field: "Length", suffix: "", required: true },
  { field: "Width", suffix: "", required: true }
];

export const CARPETSERVICEFORM = [
  { field: "Length", suffix: "ft", required: false },
  { field: "Breadth", suffix: "ft", required: false },
  { field: "Price/Sq.ft", suffix: "", required: true },
  {
    field: "Area",
    suffix: (
      <Typography
        sx={{
          border: "1px solid rgba(209, 209, 209, 1)",
          backgroundColor: "rgba(254, 247, 237, 1)",
          padding: "6px 8px",
          borderRadius: "8px",
          marginRight: "-8px"
        }}
      >
        Calculated Area = L*B
      </Typography>
    ),
    required: true
  }
];

export const LAUNDRYSERVICEFORM = [
  { field: "Weight", suffix: "Kg", required: true },
  { field: "Price", suffix: "Per/Kg", required: true },
  { field: "No of Garments", suffix: "", required: true }
];

export const ORDERTAGS = {
  SENDSMS: "sendSMS",
  SENDEMAIL: "sendEmail",
  PRINTTAGS: "printTags",
  PRINTBILLS: "printBills"
};

export const paymentModeOptions = [
  "Cash",
  "Cheque/Bank",
  "Credit Card/Debit Card",
  "Google Pay",
  "Paytm",
  "BharatPe",
  "PhonePe",
  "Other"
];

export enum PACKAGE_EXTRA_KEY {
  GARMENTSLEFT = "number_of_garments"
}
