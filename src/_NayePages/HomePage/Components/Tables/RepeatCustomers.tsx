import {
  Box,
  Card,
  CardContent,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
  IconButton
} from "@mui/material";
import { Info, Medal, Star } from "@phosphor-icons/react";
import React from "react";
import { useHistory } from "react-router";
import useUser from "@saleor/hooks/useUser";
import DataTable from "@saleor/components/DataTable/DataTable";
import { globalFonts } from "@saleor/theme.ts";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { useRepeatCustomers } from "../../queries";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";

export interface Customers {
  tenure: string;
  Aug23: string;
  Sep23: string;
  Oct23: string;
  Nov23: string;
  Dec23: string;
  Jan24: string;
}

const useStyles = makeStyles(theme => ({
  searchBar: {
    "& .MuiOutlinedInput-root": {
      padding: "2px !important",
      borderRadius: "0.5rem",
      paddingY: 0.5,
      paddingX: 1,
      "&:hover .MuiOutlinedInput-notchedOutline": {
        borderColor: "#DEDEDE"
      },
      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
        borderColor: "#DCDFE4"
      }
    },

    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: "lightgray"
    }
  },
  textStyle: {
    fontSize: "10px !important",
    fontWeight: 400,
    color: "#494949 !important"
  },
  tooltipStyling: {
    backgroundColor: "#FFBFA6 !important",
    color: "black !important",
    fontSize: "12px !important",
    width: "auto !important",
    maxWidth: "none !important",
    height: "30px !important",
    display: "flex",
    alignItems: "center",
    whiteSpace: "nowrap",
    "& .MuiTooltip-arrow": {
      color: "#FFBFA6 !important"
    }
  }
}));

export default function RepeatCustomers({ date }: { date: string }) {
  const isVSmallScreen = window.innerWidth < 1441;
  const theme = useTheme();
  const classes = useStyles();
  const { store } = useUser();
  const { data: repeatCustomer, loading } = useRepeatCustomers({
    variables: {
      clientId: store?.id,
      date
    },
    onCompleted: data => {},
    onError: error => {
      console.error({ error: error });
    }
  });
  const columns = [
    {
      formatter: (row): React.ReactElement => (
        <Stack
          direction="row"
          spacing={1}
          sx={{ justifyContent: "flex-start", paddingLeft: "0.25rem" }}
        >
          {row?.label()}
        </Stack>
      ),
      name: "Base of",
      width: "80px",
      stylesHead: {
        fontSize: "12px",
        fontFamily: "Poppins",
        width: "80px",
        border: "1.5px solid rgba(220, 223, 228, 1) !important",
        borderRight: "none !important",
        textAlign: "start !important",
        backgroundColor: "#F3F2F8",
        paddingY: "0 !important",
        paddingLeft: "0.5rem",
        color: "#343A40"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1) !important",
        borderRight: "none !important",
        borderTopLeftRadius: "0.5rem !important",
        padding: "0px 5px 0px 5px !important"
      }
    },
    ...(repeatCustomer?.homepageRepeatTotalCustomer ?? []).map(item => ({
      // name: `${item.baseMonth}\n${item.baseMonthOrderCount}`,
      name: `${item.baseMonth}`,
      width: "60px",
      formatter: (row): React.ReactElement => (
        <Stack direction="row" spacing={2}>
          {row[item.baseMonth]}
        </Stack>
      ),
      stylesHead: {
        whiteSpace: "pre-line",
        fontSize: "12px",
        fontFamily: "Poppins",
        border: "1.5px solid rgba(220, 223, 228, 1) !important",
        borderLeft: "none !important",
        borderRight: "none !important",
        textAlign: "start !important",
        backgroundColor: "#F3F2F8",
        paddingY: "0.5rem !important",
        paddingLeft: "0",
        color: "#343A40"
      },
      stylesBody: {
        border: "1.5px solid rgba(220, 223, 228, 1) !important",
        borderRight: "none !important",
        borderLeft: "none !important",
        padding: "5px 3px !important"
        // border: "1px solid red"
      }
    }))
  ];

  const rows = [
    {
      label: () => (
        <Typography
          sx={{
            color: "#343A40",
            fontFamily: "Poppins",
            fontWeight: 500,
            fontStyle: "Medium",
            fontSize: "12px",
            lineHeight: "18.12px",
            letterSpacing: "0%"
          }}
        >
          Count
        </Typography>
      ),
      ...(repeatCustomer?.homepageRepeatTotalCustomer ?? []).reduce(
        (acc, item) => {
          acc[item.baseMonth] = (
            <Typography
              sx={{
                color: "#343A40",
                fontFamily: "Poppins",
                fontWeight: 500,
                fontStyle: "Medium",
                fontSize: "10px",
                textAlign: "left",
                lineHeight: "18.12px",
                letterSpacing: "0%"
              }}
            >
              {item.baseMonthOrderCount || 0}
            </Typography>
          );
          return acc;
        },
        {}
      )
    },
    {
      label: () => (
        <Typography
          sx={{
            color: "#343A40",
            fontFamily: "Poppins",
            fontWeight: 500,
            fontStyle: "Medium",
            fontSize: "12px",
            lineHeight: "18.12px",
            letterSpacing: "0%"
          }}
        >
          Date Range
        </Typography>
      ),
      ...(repeatCustomer?.homepageRepeatTotalCustomer ?? []).reduce(
        (acc, item) => {
          acc[item.baseMonth] = (
            <Typography
              sx={{
                color: "#494949",
                fontFamily: "Poppins",
                fontWeight: 400,
                fontStyle: "Regular",
                fontSize: "10px",
                lineHeight: "18.12px",
                letterSpacing: "0%"
              }}
            >
              {item.dateRange.firstMonth}
              -
              <br />
              {item.dateRange.lastMonth}
            </Typography>
          );
          return acc;
        },
        {}
      )
    },
    // {
    //   label: () => (
    //     <Typography sx={{ fontSize: "12px", fontWeight: 500 }}>
    //       Count
    //     </Typography>
    //   ),
    //   ...(repeatCustomer?.homepageRepeatTotalCustomer ?? []).reduce(
    //     (acc, item) => {
    //       acc[item.baseMonth] = (
    //         <div className={classes.textStyle}>
    //           {item.orderCountInrange || 0}
    //         </div>
    //       );
    //       return acc;
    //     },
    //     {}
    //   )
    // },
    {
      label: () => (
        <Typography
          sx={{
            color: "#343A40",
            fontFamily: "Poppins",
            fontWeight: 500,
            fontStyle: "Medium",
            fontSize: "12px",
            lineHeight: "18.12px",
            letterSpacing: "0%"
          }}
        >
          Repeat %
        </Typography>
      ),
      ...(repeatCustomer?.homepageRepeatTotalCustomer ?? []).reduce(
        (acc, item) => {
          acc[item.baseMonth] = (
            <Typography
              sx={{
                color: " #494949",
                fontFamily: "Poppins",
                fontWeight: 400,
                fontStyle: "Regular",
                fontSize: "10px",
                lineHeight: "18.12px",
                letterSpacing: "0%"
              }}
              style={{ textAlign: "center" }}
            >
              <span style={{ whiteSpace: "nowrap" }}>
                <span style={{ color: "#343A40" }}>
                  <strong>{item.repeatPercentage || 0}%</strong>
                </span>
                ({item.orderCountInrange || 0})
              </span>
              {/* <Medal size={13} color="#edae00" weight="fill" /> */}
            </Typography>
          );
          return acc;
        },
        {}
      )
    },
    // {
    //   label: () => (
    //     <Typography sx={{ fontSize: "12px", fontWeight: 500 }}>DC</Typography>
    //   ),
    //   ...(repeatCustomer?.homepageRepeatTotalCustomer ?? []).reduce(
    //     (acc, item) => {
    //       acc[item.baseMonth] = (
    //         <div style={{ textAlign: "center" }} className={classes.textStyle}>
    //           {item.cleaningRepeatCount || 0}
    //         </div>
    //       );
    //       return acc;
    //     },
    //     {}
    //   )
    // },
    {
      label: () => (
        <Typography
          sx={{
            color: "#343A40",
            fontFamily: "Poppins",
            fontWeight: 500,
            fontStyle: "Medium",
            fontSize: "12px",
            lineHeight: "18.12px",
            letterSpacing: "0%"
          }}
        >
          DC
          <br />
          <Typography
            sx={{
              fontFamily: "Poppins",
              fontSize: "10px",
              fontWeight: 500,
              color: "#6C757D !important"
            }}
          >
            Repeat %
          </Typography>
        </Typography>
      ),
      ...(repeatCustomer?.homepageRepeatTotalCustomer ?? []).reduce(
        (acc, item) => {
          acc[item.baseMonth] = (
            <Typography
              sx={{
                color: " #494949",
                fontFamily: "Poppins",
                fontWeight: 400,
                fontStyle: "Regular",
                fontSize: "10px",
                lineHeight: "18.12px",
                letterSpacing: "0%"
              }}
              style={{ textAlign: "center" }}
            >
              <span style={{ whiteSpace: "nowrap" }}>
                <span style={{ color: "#343A40" }}>
                  <strong>{item.cleaningRepeatPercentage}%</strong>{" "}
                </span>
                ({item.cleaningRepeatCount || 0})
              </span>
            </Typography>
          );
          return acc;
        },
        {}
      )
    },
    // {
    //   label: () => (
    //     <Typography sx={{ fontSize: "12px", fontWeight: 500 }}>
    //       Laundry
    //     </Typography>
    //   ),
    //   ...(repeatCustomer?.homepageRepeatTotalCustomer ?? []).reduce(
    //     (acc, item) => {
    //       acc[item.baseMonth] = (
    //         <div style={{ textAlign: "center" }} className={classes.textStyle}>
    //           {item.laundryRepeatCount || 0}
    //         </div>
    //       );
    //       return acc;
    //     },
    //     {}
    //   )
    // },
    {
      label: () => (
        <Typography
          sx={{
            color: "#343A40",
            fontFamily: "Poppins",
            fontWeight: 500,
            fontStyle: "Medium",
            fontSize: "12px",
            lineHeight: "18.12px",
            letterSpacing: "0%"
          }}
        >
          Laundry
          <br />
          <Typography
            sx={{
              fontFamily: "Poppins",
              fontSize: "10px",
              fontWeight: 500,
              color: "#6C757D !important"
            }}
          >
            Repeat %
          </Typography>
        </Typography>
      ),
      ...(repeatCustomer?.homepageRepeatTotalCustomer ?? []).reduce(
        (acc, item) => {
          acc[item.baseMonth] = (
            <Typography
              sx={{
                color: " #494949",
                fontFamily: "Poppins",
                fontWeight: 400,
                fontStyle: "Regular",
                fontSize: "10px",
                lineHeight: "18.12px",
                letterSpacing: "0%"
              }}
              style={{ textAlign: "center" }}
              className={classes.textStyle}
            >
              <span style={{ whiteSpace: "nowrap" }}>
                <span style={{ color: "#343A40" }}>
                  <strong>{item.laundryRepeatPercentage}%</strong>{" "}
                </span>
                ({item.laundryRepeatCount || 0})
              </span>
            </Typography>
          );
          return acc;
        },
        {}
      )
    }
  ];

  return (
    <>
      {/* <GenericTable columns={columns} rows={rows}/> */}

      <Card
        elevation={3}
        sx={{
          height: "100%",
          width: "100%",
          borderRadius: "12px",
          boxShadow: "none !important"
        }}
      >
        <Box
          display="flex"
          justifyContent="space-between"
          sx={{ padding: "0.7rem 0.6rem 0.4rem 0.5rem" }}
        >
          <Box
            display="flex"
            alignItems="center"
            justifyContent="flex-start"
            gap={1}
            marginBottom={0}
          >
            <Typography
              sx={{
                fontSize: "18px",
                fontWeight: 500,
                fontFamily: `${globalFonts.poppins} !important`
              }}
            >
              Repeat Customer
            </Typography>
            <Tooltip
              title="Lorem Epsum"
              placement="right"
              arrow
              classes={{ tooltip: classes.tooltipStyling }}
            >
              <IconButton sx={{ padding: 0 }}>
                <Info size={24} color="#343330" />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
        <CardContent
          sx={{
            padding: "0.1rem 0.5rem 0.6rem 0.5rem !important",
            minHeight: loading ? "18rem" : "auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          {loading ? (
            <CustomLoader />
          ) : (
            <DataTable
              sx={{
                border: "1px solid #EAEAEA",
                borderRadius: "0.5rem",
                overflow: "auto",
                width: "100%",
                height: "100%"
              }}
              rows={rows}
              columns={columns}
            />
          )}
        </CardContent>
      </Card>
    </>
  );
}
