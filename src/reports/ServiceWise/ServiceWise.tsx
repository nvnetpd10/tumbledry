import React, { useState, FC } from "react";
import { Typography, Stack, Box } from "@mui/material";
import { makeStyles } from "@material-ui/core/styles";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import DataTable from "@saleor/components/DataTable/DataTable";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import definedRanges from "../utils";
import { useTheme } from "@material-ui/core/styles";
import { PlusCircle } from "@phosphor-icons/react";
import TablePagination from "@mui/material/TablePagination";

interface DateRange {
  startDate?: Date;
  endDate?: Date;
}

interface Row {
  serviceName: string;
  serviceType: string;
  amount: number;
  quantity: number;
}

const rows: Row[] = [
  {
    serviceName: "Dry Clean",
    serviceType: "Primary Service",
    amount: 2310,
    quantity: 19
  },
  { serviceName: "Total", serviceType: "1", amount: 2310 }
];

const useStyles = makeStyles(
  theme => ({
    container: {
      marginTop: theme.spacing(2),
      border: `1px solid ${theme.palette.divider}`,
      borderRadius: theme.shape.borderRadius
    },
    filterSection: {
      padding: theme.spacing(2),
      borderTop: `1px solid ${theme.palette.divider}`,
      display: "flex",
      flexWrap: "wrap",
      gap: theme.spacing(2)
    },
    exportButton: {
      marginTop: theme.spacing(2),
      background: theme.palette.primary.main,
      color: theme.palette.common.white,
      "&:hover": {
        background: theme.palette.primary.dark
      }
    }
  }),
  { name: "ServiceWise" }
);

const createColumns = (theme: any) => [
  {
    name: "Service Name",
    formatter: (row: Row) =>
      row.serviceName === "Total" ? (
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 600,
            backgroundColor: "rgba(220, 223, 228, 0.2)",
            lineHeight: 3,
            width: "100%"
          }}
        >
          {row.serviceName}
        </Typography>
      ) : (
        <Typography
          variant="body2"
          sx={{
            fontSize: "15px",
            padding: "11px 0px"
          }}
        >
          {row.serviceName}
        </Typography>
      ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    name: "Service Type",
    formatter: (row: Row) =>
      row.serviceName === "Total" ? (
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 600,
            backgroundColor: "rgba(220, 223, 228, 0.2)",
            lineHeight: 3,
            width: "100%"
          }}
        >
          {row.serviceType}
        </Typography>
      ) : (
        <Typography
          variant="body2"
          sx={{
            fontSize: "15px",
            padding: "11px 0px"
          }}
        >
          {row.serviceType}
        </Typography>
      ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    name: "Amount without Tax & Discount",
    formatter: (row: Row) =>
      row.serviceName === "Total" ? (
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 600,
            backgroundColor: "rgba(220, 223, 228, 0.2)",
            lineHeight: 3,
            width: "100%"
          }}
        >
          {row.amount}
        </Typography>
      ) : (
        <Typography
          variant="body2"
          sx={{
            fontSize: "15px",
            padding: "11px 0px"
          }}
        >
          {row.amount}
        </Typography>
      ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    name: "Quantity",
    formatter: (row: Row) =>
      row.serviceName === "Total" ? (
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 600,
            backgroundColor: "rgba(220, 223, 228, 0.2)",
            lineHeight: 3,
            width: "100%"
          }}
        >
          {row.quantity}
        </Typography>
      ) : (
        <Typography
          variant="body2"
          sx={{
            fontSize: "15px",
            padding: "11px 0px"
          }}
        >
          {row.quantity}
        </Typography>
      ),
    stylesBody: {
      paddingBottom: "0px !important",
      paddingTop: "0px !important"
    },
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  }
];

const ServiceWise: FC = () => {
  const classes = useStyles();
  const [dateRange, setDateRange] = useState<DateRange>({});
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5); // Default rows per page
  const theme = useTheme();
  const columns = createColumns(theme);

  const handleDateChange = (range: DateRange) => {
    setDateRange(range);
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Calculate rows for the current page
  const paginatedRows = [
    ...rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    rows[rows.length - 1]
  ].filter((row, index, self) => self.indexOf(row) === index);

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: "bold" }}>
        Service Wise Summary Report
      </Typography>
      <Box className={classes.container}>
        <Box
          className={classes.filterSection}
          sx={{ justifyContent: "space-between" }}
        >
          <Stack
            direction="row"
            spacing={{ xs: 0, sm: 2 }}
            gap={{ xs: 2, sm: 0 }}
            sx={{ flexWrap: "wrap" }}
          >
            <FilterSelectButton
              filterKey="serviceName"
              label="All Services"
              menuItems={[
                "All",
                "Dry Clean",
                "Butter Paper Packaging ",
                "Folding Packing",
                "Hanger Packing"
              ]}
              setFilterObject={() => {}}
              handleApply={() => {}}
              sx={{
                "& .MuiTypography-root": {
                  fontSize: { xs: "0.750rem", sm: "1rem" },
                  marginTop: { xs: "2px" }
                }
              }}
            />
            <DateRangeSelector
              dateRange={dateRange}
              handleDateChange={handleDateChange}
              definedRanges={definedRanges}
            />
          </Stack>
          <Box
            sx={{ display: "flex", justifyContent: "flex-end", flexGrow: 1 }}
          >
            <ButtonMui buttonType={"primary"} className={classes.exportButton}>
              <PlusCircle size={22} />
              <Typography variant="subtitle2" sx={{ pl: "0.5rem" }}>
                Export to Excel
              </Typography>
            </ButtonMui>
          </Box>
        </Box>

        <Box>
          <DataTable rows={paginatedRows} columns={columns} />
        </Box>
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

export default ServiceWise;
