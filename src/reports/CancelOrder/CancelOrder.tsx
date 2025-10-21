import React, { useState, FC } from "react";
import { Typography, Stack, Box } from "@mui/material";
import { makeStyles } from "@material-ui/core/styles";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import DataTable from "@saleor/components/DataTable/DataTable";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import TablePagination from "@mui/material/TablePagination";
import SearchBarMui from "@saleor/components/SearchBarMui";
import { useTheme } from "@material-ui/core/styles";
import { PlusCircle } from "@phosphor-icons/react";
import definedRanges from "../utils";

// import { FormControl, FormControlLabel, Checkbox } from "@mui/material";

interface DateRange {
  startDate?: Date;
  endDate?: Date;
}

interface CancelBookingRow {
  orderDateTime: string;
  orderNo: string;
  customerName: string;
  canceledOn: string;
  remark: string;
  customerDetail: string;
  dueDate: string;
  deliveredOn: string;
  pieces: number; // Fixed property name
  grossAmount: number;
  discount: number;
  tax: number;
  netAmount: number;
  advance: number;
  paid: number;
  adjustment: number;
  balance: number;
  bookedBy: string;
  orderNote: string;
  homeDelivery: boolean;
}

const rows: CancelBookingRow[] = [
  {
    orderDateTime: "2024-02-03 02:15 PM",
    orderNo: "ORD002",
    customerName: "Jane Smith",
    canceledOn: "N/A",
    remark: "No cancellation",
    customerDetail: "jane.smith@example.com | +9876543210",
    dueDate: "2024-02-07",
    deliveredOn: "2024-02-06 04:00 PM",
    pieces: 2,
    grossAmount: 2000,
    discount: 200,
    tax: 150,
    netAmount: 1950,
    advance: 1000,
    paid: 1000,
    adjustment: 50,
    balance: 0,
    bookedBy: "Agent B",
    orderNote: "Deliver before 5 PM",
    homeDelivery: true
  },
  {
    orderDateTime: "2024-02-04 09:00 AM",
    orderNo: "ORD003",
    customerName: "Alice Johnson",
    canceledOn: "N/A",
    remark: "No remarks",
    customerDetail: "alice.j@example.com | +1122334455",
    dueDate: "2024-02-08",
    deliveredOn: "2024-02-08 03:30 PM",
    pieces: 5,
    grossAmount: 3200,
    discount: 300,
    tax: 250,
    netAmount: 3150,
    advance: 1500,
    paid: 1500,
    adjustment: 0,
    balance: 1650,
    bookedBy: "Agent C",
    orderNote: "Regular order",
    homeDelivery: false
  },
  {
    orderDateTime: "2024-02-05 11:45 AM",
    orderNo: "ORD004",
    customerName: "Bob Williams",
    canceledOn: "2024-02-06 10:00 AM",
    remark: "Changed order preference",
    customerDetail: "bob.w@example.com | +6655443322",
    dueDate: "2024-02-10",
    deliveredOn: "N/A",
    pieces: 4,
    grossAmount: 2500,
    discount: 150,
    tax: 200,
    netAmount: 2550,
    advance: 700,
    paid: 700,
    adjustment: 0,
    balance: 1850,
    bookedBy: "Agent D",
    orderNote: "Pending confirmation",
    homeDelivery: false
  },
  {
    orderDateTime: "2024-02-06 08:30 AM",
    orderNo: "ORD005",
    customerName: "Tom Brown",
    canceledOn: "N/A",
    remark: "No issues",
    customerDetail: "tom.brown@example.com | +9988776655",
    dueDate: "2024-02-09",
    deliveredOn: "2024-02-09 01:00 PM",
    pieces: 1,
    grossAmount: 1000,
    discount: 50,
    tax: 80,
    netAmount: 1030,
    advance: 500,
    paid: 530,
    adjustment: 0,
    balance: 0,
    bookedBy: "Agent E",
    orderNote: "Small order",
    homeDelivery: true
  },
  {
    orderDateTime: "2024-02-07 03:00 PM",
    orderNo: "ORD006",
    customerName: "Sara Davis",
    canceledOn: "N/A",
    remark: "No cancellation",
    customerDetail: "sara.davis@example.com | +4455667788",
    dueDate: "2024-02-11",
    deliveredOn: "2024-02-11 02:00 PM",
    pieces: 6,
    grossAmount: 4000,
    discount: 300,
    tax: 400,
    netAmount: 4100,
    advance: 2000,
    paid: 2000,
    adjustment: 0,
    balance: 2100,
    bookedBy: "Agent F",
    orderNote: "Express delivery",
    homeDelivery: false
  },
  {
    orderDateTime: "2024-02-08 10:00 AM",
    orderNo: "ORD007",
    customerName: "Emily Wilson",
    canceledOn: "N/A",
    remark: "No remarks",
    customerDetail: "emily.wilson@example.com | +5566778899",
    dueDate: "2024-02-13",
    deliveredOn: "2024-02-12 04:30 PM",
    pieces: 3,
    grossAmount: 1800,
    discount: 150,
    tax: 130,
    netAmount: 1780,
    advance: 800,
    paid: 800,
    adjustment: 50,
    balance: 930,
    bookedBy: "Agent G",
    orderNote: "Urgent handling required",
    homeDelivery: true
  },
  {
    orderDateTime: "2024-02-09 01:45 PM",
    orderNo: "ORD008",
    customerName: "Chris Evans",
    canceledOn: "2024-02-10 09:30 AM",
    remark: "Customer out of town",
    customerDetail: "chris.evans@example.com | +6677889900",
    dueDate: "2024-02-15",
    deliveredOn: "N/A",
    pieces: 8,
    grossAmount: 5200,
    discount: 400,
    tax: 500,
    netAmount: 5300,
    advance: 2500,
    paid: 2500,
    adjustment: 0,
    balance: 2800,
    bookedBy: "Agent H",
    orderNote: "Special packaging",
    homeDelivery: false
  },
  {
    orderDateTime: "2024-02-10 09:15 AM",
    orderNo: "ORD009",
    customerName: "Sophia King",
    canceledOn: "N/A",
    remark: "No remarks",
    customerDetail: "sophia.king@example.com | +7788990011",
    dueDate: "2024-02-14",
    deliveredOn: "2024-02-13 05:00 PM",
    pieces: 4,
    grossAmount: 2400,
    discount: 200,
    tax: 180,
    netAmount: 2380,
    advance: 1000,
    paid: 1000,
    adjustment: 0,
    balance: 1380,
    bookedBy: "Agent I",
    orderNote: "Handle with care",
    homeDelivery: true
  },
  {
    orderDateTime: "2024-02-11 12:30 PM",
    orderNo: "ORD010",
    customerName: "Jack Miller",
    canceledOn: "N/A",
    remark: "Order on schedule",
    customerDetail: "jack.miller@example.com | +9988001122",
    dueDate: "2024-02-16",
    deliveredOn: "2024-02-15 03:45 PM",
    pieces: 10,
    grossAmount: 7000,
    discount: 500,
    tax: 600,
    netAmount: 7100,
    advance: 3000,
    paid: 3000,
    adjustment: 100,
    balance: 4000,
    bookedBy: "Agent J",
    orderNote: "Bulk order, confirm delivery",
    homeDelivery: false
  }
];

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
  { name: "CancelBookingReport" }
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
    name: "Customer Name",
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
    name: "Canceled On",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.canceledOn}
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
    name: "Remark",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.remark}
      </Typography>
    ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    },
    width: "270px"
  },
  {
    name: "Customer Detail",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.customerDetail}
      </Typography>
    ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    },
    width: "320px"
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
    name: "Discount",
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
  },
  {
    name: "Booked By",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.bookedBy}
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
    name: "Order Note",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.orderNote}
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
    name: "Home Delivery",
    formatter: (row: CancelBookingRow) => (
      <Typography
        variant="body2"
        sx={{
          fontSize: "15px",
          padding: "11px 0px"
        }}
      >
        {row.homeDelivery ? "Yes" : "No"}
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

const CancelBooking: FC = () => {
  const classes = useStyles();
  const theme = useTheme();
  const [dateRange, setDateRange] = useState<DateRange>({});
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [isHomeDelivery, setIsHomeDelivery] = React.useState(false);
  const handleOptionChange = event => {
    setIsHomeDelivery(event.target.checked);
  };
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

  const paginatedRows = rows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const columns = createColumns(theme);

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: "bold" }}>
        Cancel Booking
      </Typography>
      <SearchBarMui
        placeholder="Search by Customer Name, Mobile Number or Order ID"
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
            <FilterSelectButton
              filterKey="homeDelivery"
              label="Home Delivery"
              menuItems={["All", "Yes", "No"]}
              setFilterObject={() => {}}
              handleApply={() => {}}
            />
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
              display: "flex"
            }}
          >
            <ButtonMui
              buttonType="primary"
              className={classes.exportButton}
              sx={{ fontWeight: 500, maxWidth: "7rem" }}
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

export default CancelBooking;
