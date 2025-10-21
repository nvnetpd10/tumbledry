import React, { useState } from "react";
import { Typography, Stack, Box } from "@mui/material";
import { makeStyles } from "@material-ui/core/styles";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import DataTable from "@saleor/components/DataTable/DataTable";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import TablePagination from "@mui/material/TablePagination";
import { PlusCircle } from "@phosphor-icons/react";
import { useTheme } from "@material-ui/core/styles";
import definedRanges from "../utils";
import SearchBarMui from "@saleor/components/SearchBarMui";
import { useMemo } from "react";

interface DateRange {
  startDate?: Date;
  endDate?: Date;
}

interface CancelBookingRow {
  orderDateTime: string;
  orderNo: string;
  customerName: string;
  address: string;
  mobile: string;
  areaLocation: string;
  dueDate: string;
  deliveredOn: string;
  pieces: number;
  grossAmount: number;
  discount: number;
  tax: number;
  netAmount: number;
  advance: number;
  paid: number;
  adjustment: number;
  balance: number;
}

const useStyles = makeStyles(
  theme => ({
    container: {
      marginTop: "1rem",
      border: `1.11px solid ${theme.palette.divider}`,
      borderRadius: theme.shape.borderRadius
    },
    filterBox: {
      padding: "0.5rem 10px",
      borderTop: `1.11px solid ${theme.palette.divider}`
    },
    filterButtonContainer: {
      display: "flex",
      flexWrap: "wrap",
      gap: "0.5rem",
      marginBottom: "0.5rem",
      alignItems: "center"
    },
    containerBox: {
      padding: "0 1rem",
      [theme.breakpoints.down("sm")]: {
        padding: "0 0.5rem"
      }
    },
    exportButton: {
      backgroundColor: theme.palette.primary.main,
      color: theme.palette.common.white,
      "&:hover": {
        backgroundColor: theme.palette.primary.dark
      }
    }
  }),
  { name: "LocalityOrder" }
);

const createColumns = (theme: any) => [
  {
    name: "Order Date / Time",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.orderDateTime}
      </Typography>
    ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    },
    width: "200px"
  },
  {
    name: "Order No.",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.orderNo}
      </Typography>
    ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    },
    width: "150px"
  },
  {
    name: "Name",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.customerName}
      </Typography>
    ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    },
    width: "200px"
  },
  {
    name: "Address",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.address}
      </Typography>
    ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    },
    width: "250px"
  },
  {
    name: "Mobile",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.mobile}
      </Typography>
    ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    },
    width: "150px"
  },
  {
    name: "Area Location",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.areaLocation}
      </Typography>
    ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    },
    width: "150px"
  },
  {
    name: "Due Date",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.dueDate}
      </Typography>
    ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    },
    width: "150px"
  },
  {
    name: "Delivered On",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.deliveredOn}
      </Typography>
    ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    },
    width: "200px"
  },
  {
    name: "Pcs.",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.pieces}
      </Typography>
    ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    },
    width: "80px"
  },
  {
    name: "Gross Amount",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.grossAmount}
      </Typography>
    ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    },
    width: "150px"
  },
  {
    name: "B. Discount",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.discount}
      </Typography>
    ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    },
    width: "120px"
  },
  {
    name: "Tax",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.tax}
      </Typography>
    ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    },
    width: "120px"
  },
  {
    name: "Net Amount",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.netAmount}
      </Typography>
    ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    },
    width: "150px"
  },
  {
    name: "Advance",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.advance}
      </Typography>
    ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    },
    width: "120px"
  },
  {
    name: "Paid",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.paid}
      </Typography>
    ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    },
    width: "120px"
  },
  {
    name: "Adjustment",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.adjustment}
      </Typography>
    ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    },
    width: "150px"
  },
  {
    name: "Balance",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.balance}
      </Typography>
    ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    },
    width: "150px"
  }
];

const rows: CancelBookingRow[] = [
  {
    orderDateTime: "2024-02-04 10:30 AM",
    orderNo: "ORD003",
    customerName: "John Doe",
    address: "456 Elm St, Metropolis",
    mobile: "+9876543222",
    areaLocation: "Uptown",
    dueDate: "2024-02-08",
    deliveredOn: "2024-02-07 03:30 PM",
    pieces: 3,
    grossAmount: 3000,
    discount: 250,
    tax: 180,
    netAmount: 2930,
    advance: 1500,
    paid: 1400,
    adjustment: 30,
    balance: 0
  },
  {
    orderDateTime: "2024-02-05 01:45 PM",
    orderNo: "ORD004",
    customerName: "Emily Johnson",
    address: "789 Oak St, Gotham",
    mobile: "+9876543233",
    areaLocation: "Midtown",
    dueDate: "2024-02-09",
    deliveredOn: "2024-02-08 05:00 PM",
    pieces: 4,
    grossAmount: 4000,
    discount: 300,
    tax: 250,
    netAmount: 3950,
    advance: 2000,
    paid: 1950,
    adjustment: 50,
    balance: 0
  },
  {
    orderDateTime: "2024-02-06 09:20 AM",
    orderNo: "ORD005",
    customerName: "Michael Brown",
    address: "321 Pine St, Star City",
    mobile: "+9876543244",
    areaLocation: "West End",
    dueDate: "2024-02-10",
    deliveredOn: "2024-02-09 02:00 PM",
    pieces: 1,
    grossAmount: 1500,
    discount: 100,
    tax: 100,
    netAmount: 1500,
    advance: 800,
    paid: 700,
    adjustment: 0,
    balance: 0
  },
  {
    orderDateTime: "2024-02-07 11:10 AM",
    orderNo: "ORD006",
    customerName: "Sarah Williams",
    address: "654 Cedar St, Central City",
    mobile: "+9876543255",
    areaLocation: "East Side",
    dueDate: "2024-02-11",
    deliveredOn: "2024-02-10 06:15 PM",
    pieces: 5,
    grossAmount: 5000,
    discount: 400,
    tax: 300,
    netAmount: 4900,
    advance: 2500,
    paid: 2400,
    adjustment: 50,
    balance: 0
  }
];

const LocalityOrder = () => {
  const classes = useStyles();
  const theme = useTheme();
  const [dateRange, setDateRange] = useState<DateRange>({});
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleDateChange = (range: DateRange) => {
    setDateRange(range);
  };

  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number
  ) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const paginatedRows = useMemo(() => {
    return rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  }, [rows?.length, page, rowsPerPage]);
  const columns = createColumns(theme);

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: "bold" }}>
        Area Location
      </Typography>
      <SearchBarMui
        placeholder="Search by Area Location"
        onChange={() => {}}
        sx={{ flex: 1 }}
      />
      <Box className={classes.container}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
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
          direction="row"
          justifyContent="space-between"
          alignItems="start"
          sx={{ flexWrap: { xs: "wrap", md: "nowrap" } }}
        >
          <Box className={classes.filterButtonContainer}>
            <DateRangeSelector
              dateRange={dateRange}
              handleDateChange={handleDateChange}
              definedRanges={definedRanges}
            />
          </Box>
          <Box
            sx={{
              width: "fit-content",
              justifyContent: "flex-end",
              display: "flex",
              marginTop: { md: "3px", xs: 0 }
            }}
          >
            <ButtonMui
              buttonType="primary"
              className={classes.exportButton}
              sx={{ fontWeight: 500, maxWidth: "7rem", height: "fit-content" }}
            >
              <PlusCircle size={22} />
              <Typography variant="subtitle2" sx={{ pl: "0.5rem" }}>
                Export
              </Typography>
            </ButtonMui>
          </Box>
        </Stack>
        <DataTable rows={paginatedRows} columns={columns} />
        <TablePagination
          component="div"
          count={rows.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Box>
    </Box>
  );
};

export default LocalityOrder;
