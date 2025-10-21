import React, { useState } from "react";
import CustomerRatingTable from "./CustomerRatingTable";
import TablePagination from "@mui/material/TablePagination";
import { makeStyles } from "@material-ui/core";
import { Box, Tabs, Chip, Tab, Stack, Typography } from "@mui/material";
import { useTheme } from "@material-ui/core/styles";
import ButtonMui from "@saleor/components/ButtonMui";
import {
  Plus,
  PlusCircle,
  MinusCircle,
  Printer,
  PencilSimpleLine,
  ClipboardText
} from "@phosphor-icons/react";
import { DateRangePicker, DateRange } from "materialui-daterange-picker";
import moment from "moment-timezone";
import DataTable from '@saleor/components/DataTable'

const useStyles = makeStyles(
  theme => ({
    tablePagination: {
      "& .MuiTablePagination-selectLabel": {
        fontSize: "13.33px !important",
        color: "rgba(102, 112, 133, 1) !important"
      }
    },
    container: {
      border: "1.11px solid rgba(220, 223, 228, 1)",
      borderRadius: "22px"
    },
    containerBox: {
      padding: "0 1rem",
      [theme.breakpoints.down("sm")]: {
        padding: "0 0.5rem"
      }
    },
    filterBox: {
      padding: "0.5rem 25px",
      borderTop: "1px solid rgba(220, 223, 228, 1)",
      [theme.breakpoints.down("sm")]: {
        padding: "0.5rem 10px"
      }
    },
    Buttons: {
      padding: "1rem",
      [theme.breakpoints.down("sm")]: {
        display: "flex"
      }
    },
    filterButton: {
      backgroundColor: "#FFF !important",
      border: "1px solid rgba(67, 74, 96, 0.5) !important",
      color: "rgba(67, 74, 96, 1) !important"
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
    userLogs: {
      fontSize: "15.56px",
      color: "rgba(168, 200, 32, 1)",
      [theme.breakpoints.down("sm")]: {
        fontSize: "10px",
        textAlign: "end"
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

      "& [class*='materialui-daterange-picker-MuiMenu-paper']": {
        maxHeight: "calc(100% - 200px)",
        top: "140px !important"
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
      "& [class*='MuiListItem-root'][class*='MuiListItem-selected']": {
        backgroundColor: `${theme.palette.primary.main} !important`,
        color: "#FFF !important"
      },
      "& [class*='materialui-daterange-picker-MuiMenuItem-selected']": {
        backgroundColor: `${theme.palette.primary.main} !important`,
        color: "#FFF !important"
      },
      "& [class*='MuiListItem-button']:hover": {
        backgroundColor: `${theme.palette.primary.main} !important`
      }
    }
  }),
  { name: "CustomerRatingTableContainer" }
);

const CustomerRatingTableContainer = ({
  rows = [],
  columns = [],
//   enableLogs = false,
//   enablePrint = false,
//   enableEdit = false,
//   tabs = null,
  extraFilters = <></>
}: {
  rows: any[];
  columns: any[];
//   tabs: { count: number; value: string; label: string } | null;
//   enableLogs?: boolean;
//   enablePrint?: boolean;
//   enableEdit?: boolean;
  extraFilters?: React.ReactChild;
}) => {
  const classes = useStyles();
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(0);
  const [open, setOpen] = React.useState(false);
//   const [dateRange, setDateRange] = React.useState<DateRange>({});
  const toggle = () => setOpen(!open);
  const theme = useTheme();
//   const dateSelected = dateRange?.startDate && dateRange?.endDate;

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
    [page, rowsPerPage]
  );

  return (
    <Box className={classes.container}>
      
      <Stack
        direction="row"
        justifyContent={"space-between"}
        alignItems={"center"}
        className={classes.containerBox}
       >
        
        <Box className={classes.Buttons}>
         
          <ButtonMui
            buttonType="primary"
            sx={{
              fontSize: "15.5px",
              height: "40px",
              width: "112px",
              [theme.breakpoints.down("sm")]: {
                width: "95px"
              },
              
            }}
          >
            {" "}
            <Plus size={18} style={{ marginRight: "5px" }} /> Export
          </ButtonMui>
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
          
          <>{extraFilters}</>
        </Box>
       

        
      </Stack>
      <DataTable rows={visibleRows} columns={columns} />
      <TablePagination
        rowsPerPageOptions={[5, 10, 20, 50]}
        component="div"
        className={classes.tablePagination}
        count={rows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box>
  );
};

export default CustomerRatingTableContainer;
