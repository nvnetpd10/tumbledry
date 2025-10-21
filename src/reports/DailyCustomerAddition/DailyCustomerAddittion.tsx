import React, { FC, useState } from "react";
import { Box, Stack, Typography } from "@mui/material";
import { makeStyles } from "@material-ui/core";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import DataTable from "@saleor/components/DataTable/DataTable";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import { DateRange } from "materialui-daterange-picker";
import definedRanges from "../utils";
import { useTheme } from "@material-ui/core/styles";

interface customerOrderListTypes {
  customerDetails: string;
  pieces: string;
  netAmount: string;
  pendingPieces: string;
  pendingAmount: string;
  firstVisit: string;
  lastVisit: string;
  registerationSource: string;
}

const useStyles = makeStyles(
  theme => ({
    searchHeaders: {
      alignItems: "center",
      [theme.breakpoints.down("sm")]: {
        flexDirection: "column !important",
        marginBottom: "0.5rem"
      }
    },
    tablePagination: {
      "& .MuiTablePagination-selectLabel": {
        fontSize: "13.33px !important",
        color: "rgba(102, 112, 133, 1) !important"
      }
    },
    searchBar: {
      maxWidth: 500,
      marginBottom: 10,
      marginLeft: 0,
      "& input": {
        height: "0.8rem"
      }
    },
    Buttons: {
      [theme.breakpoints.down("sm")]: {
        display: "flex"
      }
    },
    filterBox: {
      padding: "0.5rem 25px",
      borderTop: `1.11px solid ${theme.palette.divider}`,
      [theme.breakpoints.down("sm")]: {
        padding: "0.5rem 10px"
      }
    },
    container: {
      marginTop: "1rem",
      border: `1.11px solid ${theme.palette.divider}`
    },
    containerBox: {
      padding: "0 1rem",
      [theme.breakpoints.down("sm")]: {
        padding: "0 0.5rem"
      }
    },
    filterButtonContainer: {
      display: "flex",
      flexWrap: "wrap",
      gap: "0.5rem",
      [theme.breakpoints.down("sm")]: {
        position: "relative",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "start"
      }
    },
    filterButton: {
      backgroundColor: ` ${theme.palette.primary.contrastText} !important`,
      border: `1.11px solid ${theme.palette.text.secondary} !important`,
      color: `1.11px solid ${theme.palette.text.secondary} !important`
    }
  }),
  { name: "DailyCustomerAddition" }
);

const columns = [
  {
    formatter: (row: customerOrderListTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.customerDetails}
        </Typography>
      </Stack>
    ),
    name: "Customer Details",
    width: "150px",
    stylesHead: {
      textAlign: "center",
      paddingLeft: 0
    }
  },
  {
    formatter: (row: customerOrderListTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.pieces}
        </Typography>
      </Stack>
    ),
    name: "Pieces",
    width: "90px",
    stylesHead: {
      textAlign: "center",
      paddingLeft: 0
    }
  },
  {
    formatter: (row: customerOrderListTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.netAmount}
        </Typography>
      </Stack>
    ),
    name: "Net Amount",
    width: "120px",
    stylesHead: {
      textAlign: "center",
      paddingLeft: 0
    }
  },
  {
    formatter: (row: customerOrderListTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.pendingPieces}
        </Typography>
      </Stack>
    ),
    name: "Pending Pieces",
    width: "150px",
    stylesHead: {
      textAlign: "center",
      paddingLeft: 0
    }
  },
  {
    formatter: (row: customerOrderListTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.pendingAmount}
        </Typography>
      </Stack>
    ),
    name: "Pending Amount",
    width: "150px",
    stylesHead: {
      textAlign: "center",
      paddingLeft: 0
    }
  },
  {
    formatter: (row: customerOrderListTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.firstVisit}
        </Typography>
      </Stack>
    ),
    name: "First Visit",
    width: "120px",
    stylesHead: {
      textAlign: "center",
      paddingLeft: 0
    }
  },
  {
    formatter: (row: customerOrderListTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.lastVisit}
        </Typography>
      </Stack>
    ),
    name: "Last Visit",
    width: "120px",
    stylesHead: {
      textAlign: "center",
      paddingLeft: 0
    }
  },
  {
    formatter: (row: customerOrderListTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px" }}
          marginLeft="5px"
        >
          {row?.registerationSource}
        </Typography>
      </Stack>
    ),
    name: "Registration Source",
    width: "170px",
    stylesHead: {
      textAlign: "center",
      paddingLeft: 0
    }
  }
];

const rows = [
  {
    customerDetails: "John Doe",
    pieces: "10",
    netAmount: "₹ 1000",
    pendingPieces: "5",
    pendingAmount: "₹ 500",
    firstVisit: "01/01/2021",
    lastVisit: "01/01/2021",
    registerationSource: "Walk In"
  },
  {
    customerDetails: "Jane Doe",
    pieces: "10",
    netAmount: "₹ 1000",
    pendingPieces: "5",
    pendingAmount: "₹ 500",
    firstVisit: "01/01/2021",
    lastVisit: "01/01/2021",
    registerationSource: "Mobile App"
  },
  {
    customerDetails: "John Doe",
    pieces: "10",
    netAmount: "₹ 1000",
    pendingPieces: "5",
    pendingAmount: "₹ 500",
    firstVisit: "01/01/2021",
    lastVisit: "01/01/2021",
    registerationSource: "Mobile POS"
  }
];

const DailyCustomerAddition: FC = () => {
  const [dateRange, setDateRange] = useState<DateRange>({});

  const handleDateRangeChange = (range: DateRange) => {
    setDateRange(range);
  };

  const classes = useStyles();
  const theme = useTheme();

  return (
    <Box>
      <Typography
        variant="h2"
        sx={{ fontSize: "32px", fontWeight: 700, marginBottom: 1 }}
      >
        Daily Customer Addition
      </Typography>
      <Box className={classes.container}>
        <Stack
          direction="row"
          justifyContent={"space-between"}
          alignItems={"center"}
          className={classes.containerBox}
        >
          <Box
            sx={{
              borderBottom: "4px solid #A8C820",
              lineHeight: "1.563rem",
              minHeight: "4rem",
              display: "flex",
              alignItems: "end"
            }}
          >
            <Typography
              sx={{
                fontSize: "0.973rem",
                fontFamily: 500,
                color: theme.palette.primary.main,
                marginBottom: "0.8rem"
              }}
              variant="body1"
            >
              All
            </Typography>
            <Typography
              sx={{
                fontSize: "0.903rem",
                fontWeight: 500,
                padding: "2px 10px",
                textOverflow: "ellipsis",
                background: "#F1F1F4",
                borderRadius: "8px",
                marginLeft: "8px",
                marginBottom: "0.8rem",
                fontFamily: "inter"
              }}
              variant="body1"
            >
              {rows.length}
            </Typography>
          </Box>
        </Stack>
        <Stack
          className={classes.filterBox}
          direction={"row"}
          justifyContent={"space-between"}
          alignItems={"center"}
          sx={{
            [theme.breakpoints.down("sm")]: {
              flexDirection: "column",
              alignItems: "start"
            }
          }}
        >
          <Box className={classes.filterButtonContainer}>
            <FilterSelectButton
              filterKey={"source"}
              label={"Source"}
              menuItems={[
                "All",
                "Walk In",
                "Mobile App",
                "Mobile POS",
                "Online",
                "Payment Link",
                "Super Admin",
                "Whatsapp"
              ]}
              setFilterObject={() => {}}
              handleApply={() => {}}
            />
            <DateRangeSelector
              dateRange={dateRange}
              handleDateChange={handleDateRangeChange}
              definedRanges={definedRanges}
            />
          </Box>
        </Stack>
        <DataTable rows={rows} columns={columns} />
      </Box>
    </Box>
  );
};

export default DailyCustomerAddition;
