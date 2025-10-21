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

interface DateRange {
  startDate?: Date;
  endDate?: Date;
}

interface Row {
  srn: string;
  date: string;
  amount: string;
  type: string;
  customer: string;
  order: string;
  garment: string;
  returnedFrom: string;
  reason: string;
}

const rows: Row[] = Array.from({ length: 50 }, (_, i) => ({
  srn: `SRN84${i}`,
  date: "27 Apr 2024",
  amount: "0.00",
  type: "Garment Return",
  customer: "Mr Lunish Sir",
  order: `T1266${i}`,
  garment: "Pants",
  returnedFrom: "Send to workshop",
  reason: "Chance of Damage"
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
      marginBottom: "0.5rem"
    }
  }),
  { name: "SalesReturnNote" }
);

const SalesReturnNote: FC = () => {
  const classes = useStyles();
  const [dateRange, setDateRange] = useState<DateRange>({});
  const theme = useTheme();

  // Pagination state
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleDateChange = (range: DateRange) => {
    setDateRange(range);
  };

  // Handle page change
  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  // Handle rows per page change
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Slice the rows to display only the current page's rows
  const paginatedRows = rows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const columns = [
    {
      formatter: (row: Row): React.JSX.Element => (
        <Typography variant="body2" sx={{ fontSize: "15.5px" }}>
          {row.srn}
        </Typography>
      ),
      name: "SRN #",
      width: "150px",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    },
    {
      formatter: (row: Row): React.JSX.Element => (
        <Typography variant="body2" sx={{ fontSize: "15.5px" }}>
          {row.date}
        </Typography>
      ),
      name: "Date",
      width: "150px",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    },
    {
      formatter: (row: Row): React.JSX.Element => (
        <Typography variant="body2" sx={{ fontSize: "15.5px" }}>
          {row.amount}
        </Typography>
      ),
      name: "Amount",
      width: "150px",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    },
    {
      formatter: (row: Row): React.JSX.Element => (
        <Typography variant="body2" sx={{ fontSize: "15.5px" }}>
          {row.type}
        </Typography>
      ),
      name: "Type",
      width: "150px",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    },
    {
      formatter: (row: Row): React.JSX.Element => (
        <Typography variant="body2" sx={{ fontSize: "15.5px" }}>
          {row.customer}
        </Typography>
      ),
      name: "Customer",
      width: "200px",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    },
    {
      formatter: (row: Row): React.JSX.Element => (
        <Typography variant="body2" sx={{ fontSize: "15.5px" }}>
          {row.order}
        </Typography>
      ),
      name: "Order #",
      width: "150px",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    },
    {
      formatter: (row: Row): React.JSX.Element => (
        <Typography variant="body2" sx={{ fontSize: "15.5px" }}>
          {row.garment}
        </Typography>
      ),
      name: "Garment",
      width: "150px",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    },
    {
      formatter: (row: Row): React.JSX.Element => (
        <Typography variant="body2" sx={{ fontSize: "15.5px" }}>
          {row.returnedFrom}
        </Typography>
      ),
      name: "Returned From",
      width: "200px",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    },
    {
      formatter: (row: Row): React.JSX.Element => (
        <Typography variant="body2" sx={{ fontSize: "15.5px" }}>
          {row.reason}
        </Typography>
      ),
      name: "Reason",
      width: "200px",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    }
  ];

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: "bold" }}>
        Sales Return Note
      </Typography>
      <Box className={classes.container}>
        <Stack
          className={classes.filterBox}
          direction="row"
          justifyContent="space-between"
          flexWrap="wrap"
          alignItems="start"
          sx={{
            flexWrap: { xs: "wrap", md: "nowrap" }
          }}
        >
          <Box className={classes.filterButtonContainer}>
            <FilterSelectButton
              filterKey="srnReason"
              label="SRN Reason"
              menuItems={["All", "Existing", "New"]}
              setFilterObject={() => {}}
              handleApply={() => {}}
            />
            <FilterSelectButton
              filterKey="srnBy"
              label="SRN by"
              menuItems={["All", "Process 1", "Process 2"]}
              setFilterObject={() => {}}
              handleApply={() => {}}
            />
            <FilterSelectButton
              filterKey="returnedFrom"
              label="Returned From"
              menuItems={["All", "Process 1", "Process 2"]}
              setFilterObject={() => {}}
              handleApply={() => {}}
            />
            <FilterSelectButton
              filterKey="garment"
              label="Garment"
              menuItems={["All", "Process 1", "Process 2"]}
              setFilterObject={() => {}}
              handleApply={() => {}}
            />
            <FilterSelectButton
              filterKey="returnReason"
              label="Return Reason"
              menuItems={["All", "Process 1", "Process 2"]}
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
              buttonType={"primary"}
              sx={{
                fontWeight: 500,
                maxWidth: "7rem",
                height: "fit-content",
                marginTop: {
                  xs: "0.5rem",
                  sm: 0
                }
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

export default SalesReturnNote;
