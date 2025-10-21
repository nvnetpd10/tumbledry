import { makeStyles, useTheme } from "@material-ui/core";
import { Box, Paper, Stack, Typography } from "@mui/material";
import { PlusCircle } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import DataTable from "@saleor/components/DataTable/DataTable";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import { DateRange } from "materialui-daterange-picker";
import moment from "moment";
import React, { useState } from "react";

import CalendarData from "../utils.ts";

const useStyle = makeStyles(
  theme => ({
    paperContainer: {
      border: "1px solid rgb(220, 220, 226)",
      borderRadius: "1rem !important",
      overflow: "hidden"
    },
    paperHeading: {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0.5rem",
      [theme.breakpoints.down("sm")]: {
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "start"
      },
      gap: "0.5rem"
    },

    filtersBox: {
      padding: "0.2rem"
    },
    filterContainer: {
      display: "flex",
      flexDirection: "row",
      alignItems: "center",

      [theme.breakpoints.down("sm")]: {
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "start"
      },
      gap: "0.5rem"
    }
  }),
  {
    name: "CategoryWiseSummaryReport"
  }
);

export interface categorySummaryDataType {
  category: string | React.ReactNode;
  quantity: number | React.ReactNode;
  pieces: number | React.ReactNode;
  amount: number | React.ReactNode;
}

const rowData: categorySummaryDataType[] = [
  {
    category: "Men",
    quantity: 15,
    pieces: 10,
    amount: 1000
  },
  {
    category: "Women",
    quantity: 20,
    pieces: 15,
    amount: 1500
  },
  {
    category: (() => (
      <Typography
        variant="subtitle1"
        sx={{
          fontWeight: "600",
          width: "100%",
          backgroundColor: "rgba(220, 223, 228, 0.2)",
          lineHeight: 3
        }}
      >
        Total
      </Typography>
    ))(),
    quantity: (() => (
      <Typography
        variant="subtitle1"
        sx={{
          fontWeight: "600",
          width: "100%",
          backgroundColor: "rgba(220, 223, 228, 0.2)",
          lineHeight: 3
        }}
      >
        35
      </Typography>
    ))(),
    pieces: (() => (
      <Typography
        variant="subtitle1"
        sx={{
          fontWeight: "600",
          width: "100%",
          backgroundColor: "rgba(220, 223, 228, 0.2)",
          lineHeight: 3
        }}
      >
        25
      </Typography>
    ))(),
    amount: (() => (
      <Typography
        variant="subtitle1"
        sx={{
          fontWeight: "600",
          width: "100%",
          backgroundColor: "rgba(220, 223, 228, 0.2)",
          lineHeight: 3
        }}
      >
        2500
      </Typography>
    ))()
  }
];

const columns = [
  {
    formatter: (rowData: categorySummaryDataType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "center" }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px", width: "100%", lineHeight: 3 }}
          marginLeft="0px !important"
        >
          {rowData?.category}
        </Typography>
      </Stack>
    ),
    name: "Category Name",
    width: "154px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      borderTop: "1.5px solid rgba(220, 223, 228, 1)",
      backgroundColor: "rgba(220, 223, 228, 0.2) !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      // padding: "5px !important"
      paddingTop: "0px !important",
      paddingBottom: "0px !important"
    }
  },
  {
    formatter: (rowData: categorySummaryDataType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "center" }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px", width: "100%" }}
          marginLeft="5px"
        >
          {rowData?.quantity}
        </Typography>
      </Stack>
    ),
    name: "Quantity",
    width: "154px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      borderTop: "1.5px solid rgba(220, 223, 228, 1)",
      backgroundColor: "rgba(220, 223, 228, 0.2) !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      // padding: "0 !important"
      paddingTop: "0px !important",
      paddingBottom: "0px !important"
    }
  },
  {
    formatter: (rowData: categorySummaryDataType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "center" }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px", width: "100%" }}
          marginLeft="5px"
        >
          {rowData?.pieces}
        </Typography>
      </Stack>
    ),
    name: "Pcs.",
    width: "154px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      borderTop: "1.5px solid rgba(220, 223, 228, 1)",
      backgroundColor: "rgba(220, 223, 228, 0.2) !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      // padding: "5px !important"
      paddingTop: "0px !important",
      paddingBottom: "0px !important"
    }
  },
  {
    formatter: (rowData: categorySummaryDataType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: "center", justifyContent: "center" }}
      >
        <Typography
          variant="body2"
          sx={{ fontSize: "15.5px", width: "100%" }}
          marginLeft="5px"
        >
          {rowData?.amount}
        </Typography>
      </Stack>
    ),
    name: "Amount",
    width: "154px",
    border: "unset",
    align: "center",
    paddingLeft: "0",
    stylesHead: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      borderTop: "1.5px solid rgba(220, 223, 228, 1)",
      backgroundColor: "rgba(220, 223, 228, 0.2) !important"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      //   padding: "5px !important"
      paddingTop: "0px !important",
      paddingBottom: "0px !important"
    }
  }
];

const categorySummaryReport = () => {
  const theme = useTheme();
  const classes = useStyle({});

  const [dateRange, setDateRange] = useState<DateRange>({});
  const handleDateChange = (range: DateRange) => {
    setDateRange(range);
  };
  return (
    <>
      <Typography sx={{ fontSize: "2rem", fontWeight: 700 }} pb={"2rem"}>
        Category Wise Summary Report
      </Typography>
      <Paper className={classes.paperContainer}>
        <Box className={classes.paperHeading}>
          <Box className={classes.filtersBox}>
            <FilterSelectButton
              filterKey={"category_name"}
              label={"Category Name"}
              menuItems={[
                "All",
                "Men",
                "Women",
                "Kids",
                "Households",
                "Others"
              ]}
              setFilterObject={() => {}}
              handleApply={() => {}}
            />
          </Box>
          <Box className={classes.filterContainer}>
            <DateRangeSelector
              dateRange={dateRange}
              handleDateChange={handleDateChange}
              sx={{ whiteSpace: "nowrap !important", maxWidth: "20rem" }}
              definedRanges={CalendarData}
            />

            <ButtonMui
              buttonType={"primary"}
              sx={{ fontWeight: 500, maxWidth: "7rem" }}
              fullWidth
            >
              <PlusCircle size={22} />
              <Typography variant="subtitle2" sx={{ pl: "0.5rem" }}>
                Export
              </Typography>
            </ButtonMui>
          </Box>
        </Box>

        <DataTable columns={columns} rows={rowData} />
      </Paper>
    </>
  );
};

export default categorySummaryReport;
