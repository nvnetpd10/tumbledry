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
import AutoCompleteSearchBar from "@saleor/components/AutoCompleteSearchBar/AutoCompleteSearchBar";
import theme from "@mui/material";

interface DateRange {
  startDate?: Date;
  endDate?: Date;
}

interface Row {
  orderNumber: string;
  orderDate: string;
  customerName: string;
  returnDate: string;
  returnFrom: string;
  garment: string;
  remarkToReturn: string;
  returnedBy: string;
}

const rows: Row[] = Array.from({ length: 50 }, (_, i) => ({
  orderNumber: "T13188",
  orderDate: "01 May 2024",
  customerName: "Amit Kumar",
  returnDate: "05 May 2024",
  returnFrom: "Send to workshop",
  garment: "Men-T Shirt",
  remarkToReturn: "Cut Marks",
  returnedBy: "TestingStore"
}));

const useStyles = makeStyles(
  theme => ({
    container: {
      marginTop: "1rem",
      border: `1.11px solid ${theme.palette.divider}`,
      borderRadius: "0.4rem"
    },
    filterBox: {
      padding: "0.5rem 5px !important",
      borderTop: `1.11px solid ${theme.palette.divider}`,
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-between",
      [theme.breakpoints.down("md")]: {
        flexDirection: "column"
      },
      gap: "0.5rem"
    },
    filterButtonContainer: {
      display: "flex",
      [theme.breakpoints.down("md")]: {
        flexDirection: "column"
      },
      gap: "0.5rem",
      marginBottom: "0.5rem"
    }
  }),
  { name: "GarmentDetails" }
);

const createColumns = (theme: any) => [
  {
    formatter: (row: Row) => (
      <Box>
        <Typography variant="body2">{row.orderNumber}</Typography>
      </Box>
    ),
    name: "Order Number",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.customerName}</Typography>
    ),
    name: "Customer Name",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.orderDate}</Typography>
    ),
    name: "Order Date",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.returnDate}</Typography>
    ),
    name: "Returned Date",
    width: "120px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    },
    stylesBody: {
      color: "red"
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.returnFrom}</Typography>
    ),
    name: "Returned From",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.garment}</Typography>
    ),
    name: "Garment",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.remarkToReturn}</Typography>
    ),
    name: "Remark to Return",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.returnedBy}</Typography>
    ),
    name: "Returned By",
    width: "120px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  }
];

const ReturnedGarments: FC = () => {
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
      <Typography
        variant="h4"
        sx={{ fontWeight: "bold", marginBottom: "1rem" }}
      >
        Returned Garments
      </Typography>
      <AutoCompleteSearchBar
        options={["Order A", "Order B", "Order C", "Customer A", "Customer B"]}
        label="Search by Order or Customer Name"
      />

      <Box className={classes.container}>
        <Box className={classes.filterBox}>
          <Box
            sx={{
              "& .MuiTypography-root": {
                fontSize: { xs: "0.750rem", sm: "1rem" },
                marginTop: { xs: "2px" }
              }
            }}
          >
            <FilterSelectButton
              filterKey={"removed_garments"}
              label={
                <Typography sx={{ whiteSpace: "nowrap" }}>
                  Removed Garment From
                </Typography>
              }
              menuItems={[
                "All",
                "Send to workshop",
                "Receive from workshop",
                "Mark for Delivery",
                "Delivery"
              ]}
              // sx={{
              //   "& .MuiTypography-root": {
              //     fontSize: { xs: "0.750rem", sm: "1rem" },
              //     marginTop: { xs: "2px" }
              //   }
              // }}
              setFilterObject={() => {}}
              handleApply={() => {}}
            />
          </Box>
          <Box className={classes.filterButtonContainer}>
            <Box
              sx={{
                "& .MuiTypography-root": {
                  fontSize: { xs: "0.750rem", sm: "1rem" },
                  marginTop: { xs: "2px" }
                }
              }}
            >
              <DateRangeSelector
                dateRange={dateRange}
                handleDateChange={handleDateChange}
                definedRanges={definedRanges}
              />
            </Box>

            <ButtonMui
              buttonType="primary"
              sx={{
                fontWeight: 500,
                maxWidth: { xs: "6rem", sm: "7rem" },
                height: "fit-content",
                "& .MuiTypography-root": {
                  fontSize: { xs: "0.750rem", sm: "1rem" },
                  marginTop: { xs: "2px" }
                }
              }}
            >
              <PlusCircle size={22} />
              <Typography variant="subtitle2" sx={{ pl: "0.5rem" }}>
                Export
              </Typography>
            </ButtonMui>
          </Box>
        </Box>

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

export default ReturnedGarments;
