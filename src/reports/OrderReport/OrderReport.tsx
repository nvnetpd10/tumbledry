import React, { useState, FC } from "react";
import { Typography, Stack, Box } from "@mui/material";
import { makeStyles } from "@material-ui/core/styles";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import DataTable from "@saleor/components/DataTable/DataTable";
import definedRanges from "../utils";
import { useTheme } from "@material-ui/core/styles";
import { PlusCircle } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import TablePagination from "@mui/material/TablePagination";
import SearchBarMui from "@saleor/components/SearchBarMui";

interface DateRange {
  startDate?: Date;
  endDate?: Date;
}

interface Row {
  orderDate: string;
  orderTime: string;
  orderNumber: string;
  customerName: string;
  address: string;
  phone: string;
  prefrence: string;
  dueDate: string;
  lastActivity: string;
  pcs: number;
  weight: number;
  grossAmount: number;
  discount: number;
  tax: number;
  netAmount: number;
  advance: number;
  paid: number;
  adjustment: number;
  balance: number;
  advanceReceived: number;
  advanceUsed: number;
  bookedBy: string;
  workshopNote: string;
  orderNote: string;
  homeDelivery: string;
  areaLocation: string;
  garmentsInspectedBy: string;
  customerGSTIN: number;
  registrationSource: string;
  orderNoFromPOS: number;
  package: string;
  packageType: string;
  packageName: string;
  feedback: string;
  tags: string;
  primaryServices: string;
  topUpExtraService: string;
  orderStatus: string;
  lastPaymentActivity: string;
  couponCode: string;
}

const rows: Row[] = Array.from({ length: 50 }, (_, i) => ({
  orderDate: "01 Jul 2024",
  orderTime: `07:0${i + 1}:00 AM`,
  orderNumber: `T13${20 + i}`,
  customerName: `Customer ${i + 1}`,
  address: `Address ${i + 1}`,
  phone: `8183069${200 + i}`,
  prefrence: "Standard",
  dueDate: "04 Jul 2024",
  lastActivity: "Last Activity Info",
  pcs: 13 + i,
  weight: 2.23 + i * 0.5,
  grossAmount: 1200 - i * 50,
  discount: i * 10,
  tax: i * 5,
  netAmount: 1200 - i * 60,
  advance: 200,
  paid: 0,
  adjustment: 0,
  balance: 1200 - i * 60,
  advanceReceived: 100,
  advanceUsed: 50,
  bookedBy: "Testing Store",
  workshopNote: `Workshop Note ${i + 1}`,
  orderNote: `Order Note ${i + 1}`,
  homeDelivery: i % 2 === 0 ? "Yes" : "No",
  areaLocation: `Area ${i + 1}`,
  garmentsInspectedBy: `Inspector ${i + 1}`,
  customerGSTIN: 1234567890 + i,
  registrationSource: "Online",
  orderNoFromPOS: 2000 + i,
  package: "Basic",
  packageType: "Type A",
  packageName: `Package Name ${i + 1}`,
  feedback: "Positive",
  tags: "Tag1, Tag2",
  primaryServices: "Cleaning",
  topUpExtraService: "Ironing",
  orderStatus: "Completed",
  lastPaymentActivity: "Payment Info",
  couponCode: `CODE${i + 1}`
}));

const useStyles = makeStyles(
  theme => ({
    container: {
      marginTop: "1rem",
      border: `1.11px solid ${theme.palette.divider}`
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
    }
  }),
  { name: "OrderReport" }
);
const createColumns = (theme: any) => [
  {
    formatter: (row: Row) => (
      <Box>
        <Typography variant="body2">{row.orderDate}</Typography>
        <Typography variant="body2">{row.orderTime}</Typography>
      </Box>
    ),
    name: "Order Date/Time",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.orderNumber}</Typography>
    ),
    name: "Order No.",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.customerName}</Typography>
    ),
    name: "Name",
    width: "200px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.address}</Typography>
    ),
    name: "Address",
    width: "250px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.phone}</Typography>
    ),
    name: "Phone",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.prefrence}</Typography>
    ),
    name: "Prefrence",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.dueDate}</Typography>
    ),
    name: "Due Date",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.lastActivity}</Typography>
    ),
    name: "Last Activity",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => <Typography variant="body2">{row.pcs}</Typography>,
    name: "Pcs",
    width: "100px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.weight}</Typography>
    ),
    name: "Weight",
    width: "100px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.grossAmount}</Typography>
    ),
    name: "Gross Amount",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.discount}</Typography>
    ),
    name: "Discount",
    width: "100px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.netAmount}</Typography>
    ),
    name: "Net Amount",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => <Typography variant="body2">{row.tax}</Typography>,
    name: "Tax",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.advance}</Typography>
    ),
    name: "Advance",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.paid}</Typography>
    ),
    name: "Paid",
    width: "100px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.adjustment}</Typography>
    ),
    name: "Adjustment",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.balance}</Typography>
    ),
    name: "Balance",
    width: "100px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.advanceReceived}</Typography>
    ),
    name: "Advance Received",
    width: "200px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.advanceUsed}</Typography>
    ),
    name: "Advance Used",
    width: "200px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.bookedBy}</Typography>
    ),
    name: "Booked by",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.workshopNote}</Typography>
    ),
    name: "Workshop Note",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.orderNote}</Typography>
    ),
    name: "Order Note",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.homeDelivery}</Typography>
    ),
    name: "Home Delivery",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.areaLocation}</Typography>
    ),
    name: "Area Location",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.garmentsInspectedBy}</Typography>
    ),
    name: "Garments Insepected By",
    width: "265px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.customerGSTIN}</Typography>
    ),
    name: "Customer GSTIN",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.registrationSource}</Typography>
    ),
    name: "Registration Source",
    width: "265px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.orderNoFromPOS}</Typography>
    ),
    name: "Order From POS",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.package}</Typography>
    ),
    name: "Package",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.packageType}</Typography>
    ),
    name: "Package Type",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.packageName}</Typography>
    ),
    name: "Package Name",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.feedback}</Typography>
    ),
    name: "Feedback",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.tags}</Typography>
    ),
    name: "Tags",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.primaryServices}</Typography>
    ),
    name: "Primary Services",
    width: "200px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.topUpExtraService}</Typography>
    ),
    name: "Top Up/Extra Service",
    width: "200px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.orderStatus}</Typography>
    ),
    name: "Order Status",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.lastPaymentActivity}</Typography>
    ),
    name: "Last Payment Activity",
    width: "250px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.couponCode}</Typography>
    ),
    name: "Coupon Code",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  }
];

const OrderReport: FC = () => {
  const classes = useStyles();
  const [dateRange, setDateRange] = useState<DateRange>({});
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const theme = useTheme();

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
        Order Report
      </Typography>
      <Box className={classes.container}>
        <Stack
          className={classes.filterBox}
          direction="row"
          justifyContent="space-between"
          alignItems="start"
          sx={{
            flexWrap: { xs: "wrap", md: "nowrap" }
          }}
        >
          <Box className={classes.filterButtonContainer}>
            <Box sx={{ width: { xs: "100%", md: "20%" }, marginTop: "-10px" }}>
              <SearchBarMui
                placeholder="Customer Name"
                onChange={() => {}}
                sx={{ flex: 1 }}
              />
            </Box>
            <Box sx={{ width: { xs: "100%", md: "20%" }, marginTop: "-10px" }}>
              <SearchBarMui
                placeholder="Order No"
                onChange={() => {}}
                sx={{ flex: 1 }}
              />
            </Box>
            <Box sx={{ width: { xs: "100%", md: "20%" }, marginTop: "-10px" }}>
              <SearchBarMui
                placeholder="Employee Name"
                onChange={() => {}}
                sx={{ flex: 1 }}
              />
            </Box>
            <FilterSelectButton
              filterKey="orderType"
              label="Order Type"
              menuItems={["All", "Pickup", "Drop Off"]}
              setFilterObject={() => {}}
              handleApply={() => {}}
            />

            <FilterSelectButton
              filterKey="discount"
              label="Discount"
              menuItems={["All", "10%", "20%"]}
              setFilterObject={() => {}}
              handleApply={() => {}}
            />
            <FilterSelectButton
              filterKey="deliveryType"
              label="Delivery Type"
              menuItems={["All", "Standard", "Express"]}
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
              display: "flex",
              marginTop: { md: "3px", xs: 0 }
            }}
          >
            <ButtonMui
              buttonType="primary"
              sx={{
                fontWeight: 500,
                maxWidth: "7rem",
                height: "fit-content"
                // marginTop: { xs: "0.5rem", sm: 0 }
              }}
            >
              <PlusCircle size={22} />
              <Typography variant="subtitle2" sx={{ pl: "0.5rem" }}>
                Export
              </Typography>
            </ButtonMui>
          </Box>
        </Stack>

        <DataTable rows={paginatedRows} columns={columns} />

        {/* Pagination */}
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

export default OrderReport;
