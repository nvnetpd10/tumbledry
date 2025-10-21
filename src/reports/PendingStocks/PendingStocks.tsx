import { makeStyles, useTheme } from "@material-ui/core";
import { Box, Paper, Stack, Typography } from "@mui/material";
import { PlusCircle } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import DataTable from "@saleor/components/DataTable/DataTable";
import React from "react";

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
      width: "100%",
      alignItems: "center",
      justifyContent: "end",

      [theme.breakpoints.down("sm")]: {
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "start"
      },
      gap: "0.5rem"
    }
  }),
  {
    name: "PendingStocks"
  }
);

export interface PendingStocksDataType {
  stage: string | React.ReactNode;
  orders: number | React.ReactNode;
  garments: number | React.ReactNode;
  valueOfGarments: number | React.ReactNode;
}

const rowData: PendingStocksDataType[] = [
  {
    stage: (() => (
      <>
        <Box sx={{ width: "100%", my: 1 }}>
          <Typography
            variant="body1"
            sx={{
              fontWeight: "bold",
              color: "#A8C820"
            }}
          >
            Unprocessed
          </Typography>
          <Typography variant="subtitle2">
            Unprocessed garments in store, yet to be dispatched for processing
            unit.
          </Typography>
        </Box>
      </>
    ))(),
    orders: 15,
    garments: 10,
    valueOfGarments: 1000
  },
  {
    stage: (() => (
      <>
        <Box sx={{ width: "100%", my: 1 }}>
          <Typography
            variant="body1"
            sx={{
              fontWeight: "bold",
              color: "#A8C820"
            }}
          >
            On the way to store
          </Typography>
          <Typography variant="subtitle2">
            Garments dispatched from workshop to store and are in the transit.
          </Typography>
        </Box>
      </>
    ))(),
    orders: 15,
    garments: 10,
    valueOfGarments: 1000
  },
  {
    stage: (() => (
      <>
        <Box sx={{ width: "100%", my: 1 }}>
          <Typography
            variant="body1"
            sx={{
              fontWeight: "bold",
              color: "#A8C820"
            }}
          >
            Ready
          </Typography>
          <Typography variant="subtitle2">
            Garments packed and prepared for delivery.
          </Typography>
        </Box>
      </>
    ))(),
    orders: 15,
    garments: 10,
    valueOfGarments: 1000
  },
  {
    stage: (() => (
      <>
        <Box sx={{ width: "100%", my: 1 }}>
          <Typography
            variant="body1"
            sx={{
              fontWeight: "bold",
              color: "#A8C820"
            }}
          >
            Assigned for Delivery
          </Typography>
          <Typography variant="subtitle2">
            Garments allocated to home delivery staff to deliver at customer
            doorstep.
          </Typography>
        </Box>
      </>
    ))(),
    orders: 15,
    garments: 10,
    valueOfGarments: 1000
  },
  {
    stage: (() => (
      <>
        <Box sx={{ width: "100%", my: 1 }}>
          <Typography
            variant="body1"
            sx={{
              fontWeight: "bold",
              color: "#A8C820"
            }}
          >
            Out for Delivery
          </Typography>
          <Typography variant="subtitle2">
            Garments en route for home delivery and are available with the
            delivery staff or van.
          </Typography>
        </Box>
      </>
    ))(),
    orders: 15,
    garments: 10,
    valueOfGarments: 1000
  }
];

const columns = [
  {
    formatter: (rowData: PendingStocksDataType): React.JSX.Element => (
      <Stack
        direction="row"
        spacing={2}
        sx={{
          alignItems: "center",
          justifyContent: "start"
        }}
      >
        <Typography
          variant="body2"
          sx={{
            fontSize: "15.5px",
            width: "100%",
            lineHeight: 3,
            textAlign: "start"
          }}
          marginLeft="0px !important"
        >
          {rowData?.stage}
        </Typography>
      </Stack>
    ),
    name: "Stage",
    width: "154px",
    align: "start",
    stylesHead: {
      borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
      paddingTop: "20px !important",
      paddingBottom: "20px !important",
      borderTop: "1.5px solid rgba(220, 223, 228, 1)",
      backgroundColor: "rgba(220, 223, 228, 0.2) !important",
      paddingRight: "15px"
    },
    stylesBody: {
      border: "1.5px solid rgba(220, 223, 228, 1)",
      paddingRight: "15px !important",
      paddingTop: "0px !important",
      paddingBottom: "0px !important"
    }
  },
  {
    formatter: (rowData: PendingStocksDataType): React.JSX.Element => (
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
          {rowData?.orders}
        </Typography>
      </Stack>
    ),
    name: "Orders",
    width: "154px",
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
    formatter: (rowData: PendingStocksDataType): React.JSX.Element => (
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
          {rowData?.garments}
        </Typography>
      </Stack>
    ),
    name: "Garments",
    width: "154px",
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
    formatter: (rowData: PendingStocksDataType): React.JSX.Element => (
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
          {rowData?.valueOfGarments}
        </Typography>
      </Stack>
    ),
    name: "Value of Garments",
    width: "154px",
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

const PendingStocks = () => {
  // const theme = useTheme();
  const classes = useStyle({});

  // const [dateRange, setDateRange] = useState<DateRange>({});
  // const handleDateChange = (range: DateRange) => {
  //   setDateRange(range);
  // };
  return (
    <>
      <Typography sx={{ fontSize: "2rem", fontWeight: 700 }} pb={"2rem"}>
        Pending Stocks
      </Typography>
      <Paper className={classes.paperContainer}>
        <Box className={classes.paperHeading}>
          {/* <Box className={classes.filtersBox}>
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
          </Box> */}
          <Box className={classes.filterContainer}>
            {/* <DateRangeSelector
              dateRange={dateRange}
              handleDateChange={handleDateChange}
              sx={{ whiteSpace: "nowrap !important", maxWidth: "20rem" }}
              definedRanges={CalendarData}
            /> */}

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

        <DataTable
          columns={columns}
          rows={rowData}
          totalSummary={{
            // columnTotals: [
            //   { column: "Stage", total: "Total", textAlign: "start" },
            //   { column: "Orders", total: 2008 },
            //   { column: "Garments", total: 13259 }
            // ],
            fullSummary: {
              value:
                "Total Orders : 2008 | Total Garments : 13259 | Total Value of Stock : 1045138.57 | Total Unpaid Amount : 998610.13 | Total Order Overdue : 142"
            }
          }}
        />
      </Paper>
    </>
  );
};

export default PendingStocks;
