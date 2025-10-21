import {
    Box,
    Typography,
    Checkbox,
    Popper,
    FormControl,
    Select,
    MenuItem,
    useTheme,
  } from "@mui/material";
  import { MapPin } from "@phosphor-icons/react"
  import   attendenceIcon  from "@assets/images/attendence.svg"
  import   attendenceTableIcon  from "@assets/images/runner-attendence.svg"
  import  { MapTableIcon}  from "@assets/images/runner-map.svg"
  import runnerIcon from "@assets/images/runner-icon.svg"
  import SVG from "react-inlinesvg";
  import React, { ReactNode } from "react";
  import { Stack } from "@mui/material";
  import { makeStyles } from "@material-ui/core";
  import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
  // import SearchBarCreateOrder from "../CreateOrder/SearchBarCreateOrder";
  import MyRunnerTable from "./components/RunnerTable";
import { pickupActionedTableRows } from "./pickupActionedJSON";
import DataTable from "@saleor/components/DataTable/DataTable";
  // import { StoreAction } from "./StoreActions";
  
  export interface invoiceListType {
    invoice_id: string;
    payment_date: string;  
    amount: number;
    status: string;
  }
  
  const useStyles = makeStyles(
    theme => ({}),
   
  );
  const rows = [
      {
        invoice_id: "12345",
        payment_date: "01 Jan 2023",
        amount: "15000",
        status: "Paid",
      },
      {
        invoice_id: "12345",
        payment_date: "01 Jan 2023",
        amount: "15000",
        status: "Paid",
      },
      {
        invoice_id: "12345",
        payment_date: "01 Jan 2023",
        amount: "15000",
        status: "Paid",
      }
  ]
  const columns = [
    {
      formatter: (row: invoiceListType): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "left", marginRight: "1rem" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "1.2rem", fontWeight: 500,fontFamily: "'Inter', sans-serif",whiteSpace: "nowrap" }}
            marginLeft="0px !important"
          >
            {row?.invoice_id}
          </Typography>
        </Stack>
      ),
      name: "Invoice Id",
      width: "90px",
      align: "Left",
      paddingLeft: "0",
      marginRight: "0.3rem !important",
      stylesHead: {
        border: "none",
        fontSize: "16px !important",
        fontWeight: "500 !important",
        fontFamily: "'Inter', sans-serif",
        color: "#000"
        // backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      },
      stylesBody: {
        //   borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
        border: "none",
        paddingTop: "16px !important",
        paddingBottom: "16px !important",
        paddingLeft: "0 !important",
        whiteSpace: "nowrap"
        // backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      }
    },
    
    {
        formatter: (row: invoiceListType): React.JSX.Element => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "left", marginRight: "1rem" }}
          >
            <Typography
              variant="body2"
              sx={{ fontSize: "1.2rem", fontWeight: 500,fontFamily: "'Inter', sans-serif",whiteSpace: "nowrap" }}
              marginLeft="0px !important"
            >
              {row?.payment_date}
            </Typography>
          </Stack>
        ),
        name: "Payment Date",
        width: "110px",
        align: "left",
        paddingLeft: "0",
        stylesHead: {
          border: "none",
          fontSize: "16px !important",
          fontWeight: "500 !important",
          fontFamily: "'Inter', sans-serif",
          whiteSpace: "nowrap",
          color: "#000"
        //   backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        },
        stylesBody: {
          //   borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
          border: "none",
          paddingTop: "16px !important",
          paddingBottom: "16px !important",
          paddingLeft: "0 !important",
        //   backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        }
      },
    {
      formatter: (row: invoiceListType): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "left", marginRigh: "1rem" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "1.2rem", fontWeight: 500,fontFamily: "'Inter', sans-serif",whiteSpace: "nowrap" }}
            marginLeft="5px"
          >
            {row?.amount}
          </Typography>
        </Stack>
      ),
      name: "Amount",
      width: "90px",
      // border: "unset",
      align: "left",
      paddingLeft: "0",
      stylesHead: {
        border: "none",
        // backgroundColor: "rgba(220, 223, 228, 0.2) !important",
        whiteSpace: "nowrap",
        fontSize: "16px !important",
        fontWeight: "500 !important",
        fontFamily: "'Inter', sans-serif",
        color: "#000"
      },
      stylesBody: {
        border: "none",
        //   borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
        paddingLeft: "0 !important",
        // backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      }
    },
    {
      formatter: (row: invoiceListType): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "left", marginRight: "1rem" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "1.2rem", fontWeight: 500,fontFamily: "'Inter', sans-serif",whiteSpace: "nowrap" }}
            marginLeft="5px"
          >
            {row?.status}
          </Typography>
        </Stack>
      ),
      name: "Status",
      width: "90px",
      // border: "unset",
      align: "left",
      paddingLeft: "0",
      stylesHead: {
        border: "none",
        fontSize: "16px !important",
        fontWeight: "500 !important",
        fontFamily: "'Inter', sans-serif",
        whiteSpace: "nowrap",
        color: "#000"
        // backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      },
      stylesBody: {
        //   borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
        border: "none",
        paddingLeft: "0 !important",
        // backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      }
    },
 
    
  ];
  
  const InvoiceSummary = () => {
    const classes = useStyles();
    const theme = useTheme();
    return (
      <Box>
        <DataTable rows={rows} columns={columns} />
      </Box>
    );
  };
  
  export default InvoiceSummary;
  