import React, { useState } from "react";
// import TablePagination from "@mui/material/TablePagination";
import { makeStyles } from "@material-ui/core";
import {
  Box,
  Tabs,
  Chip,
  Tab,
  Stack,
  Typography,
  Popper,
  FormControl,
  Select,
  MenuItem
} from "@mui/material";
import { useTheme } from "@material-ui/core/styles";
import ButtonMui from "@saleor/components/ButtonMui";
import {
  Plus,
  PlusCircle,
  MinusCircle,
  Printer,
  PencilSimpleLine
} from "@phosphor-icons/react";
// import { DateRangePicker, DateRange } from "materialui-daterange-picker";
import moment from "moment-timezone";
import DataTable from "@saleor/components/DataTable";

const useStyles = makeStyles(
  theme => ({
    tablePagination: {
      "& .MuiTablePagination-selectLabel": {
        fontSize: "13.33px !important",
        color: "rgba(102, 112, 133, 1) !important"
      }
    },
    container: {
      // border: "1.11px solid rgba(220, 223, 228, 1)",
      // borderRadius: "22px",
      marginBottom: "2rem"
    },
    filterBox: {
      padding: "0.5rem 25px",
      borderTop: "1px solid rgba(220, 223, 228, 1)",
      [theme.breakpoints.down("sm")]: {
        padding: "0.5rem 10px"
      }
    },
    filterButton: {
      backgroundColor: "#FFF !important",
      border: "1px solid rgba(67, 74, 96, 0.5) !important",
      color: "rgba(67, 74, 96, 1) !important",
      [theme.breakpoints.down("sm")]: {
        marginLeft: "0 !important"
      }
    },
    filterButtonContainer: {
      [theme.breakpoints.down("sm")]: {
        position: "relative",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "start",
        flexWrap: "wrap",
        gap: "0.5rem"
      }
    },
    dateRangePicker: {},
    datePickerOverlay: {
      position: "absolute",
      display: "flex",
      alignItems: "center",
      marginBottom: "10px",
      flexDirection: "column",
      zIndex: 3,
      [theme.breakpoints.down("sm")]: {
        boxShadow: "5px 5px 2px rgba(67, 74, 96, 0.5)",
        maxHeight: "500px",
        overflowY: "scroll",
        top: 0,
        "& [class*='materialui-daterange-picker-makeStyles-header']": {
          padding: "20px 15px"
        },
        "& [class*='materialui-daterange-picker-makeStyles-headerItem']": {
          padding: "0"
        }
      },

      "& .MuiPaper-elevation5": {
        border: "1px solid rgba(67, 74, 96, 0.5)",
        borderRadius: "8px"
      },

      // Target dynamic classes using attribute selectors
      "& [class*='MuiGrid-wrap-xs-nowrap']": {
        [theme.breakpoints.down("sm")]: {
          flexDirection: "column"
        }
      },
      "& [class*='makeStyles-filled']": {
        backgroundColor: theme.palette.primary.main
      },
      "& [class*='makeStyles-highlighted']": {
        backgroundColor: "rgba(238, 255, 166, 1)"
      },
      "& [class*='MuiListItem-button']:focus": {
        backgroundColor: theme.palette.primary.main
      },
      "& [class*='materialui-daterange-picker-MuiMenu-paper']": {
        maxHeight: "calc(100% - 200px)",
        top: "140px !important"
      },
      "& [class*='materialui-daterange-picker-MuiMenuItem-selected']": {
        backgroundColor: `${theme.palette.primary.main} !important`,
        color: "#FFF !important"
      },
      "& [class*='MuiListItem-root'][class*='MuiListItem-selected']": {
        backgroundColor: `${theme.palette.primary.main} !important`,
        color: "#FFF !important"
      },
      "& [class*='MuiListItem-button']:hover": {
        backgroundColor: `${theme.palette.primary.main} !important`
      }
    },
    selectedText: {
      color: theme.palette.primary.main,
      fontWeight: "bold"
    }
  }),
  { name: "runnerTable" }
);

const MyRunnerTable = ({
  rows = [],
  columns = [],
  loading
}: {
  rows: any[];
  columns: any[];
  loading: any;
}) => {
  const classes = useStyles();
  const [rowsPerPage, setRowsPerPage] = useState(4);
  const [page, setPage] = useState(0);
  const [open, setOpen] = React.useState(false);
  //   const [dateRange, setDateRange] = React.useState<DateRange>({});
  const tabs = [{ count: rows.length, value: "", label: "All" }];
  const toggle = () => setOpen(!open);
  const theme = useTheme();

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const visibleRows = React.useMemo(
    () => [...rows].slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [page, rowsPerPage, rows]
  );

  return (
    <Box className={classes.container}>
      <DataTable loading={loading} rows={rows} columns={columns} />
      {/* <TablePagination
        rowsPerPageOptions={[5, 10, 20, 50]}
        component="div"
        className={classes.tablePagination}
        count={rows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      /> */}
    </Box>
  );
};

export default MyRunnerTable;
