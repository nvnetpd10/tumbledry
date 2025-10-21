import React, { useState } from "react";
import TablePagination from "@mui/material/TablePagination";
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
  MenuItem,
  CircularProgress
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
import { DateRange } from "materialui-daterange-picker";
import DataTable from "@saleor/components/DataTable";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import ExportButton from "@saleor/components/ExportButton/ExportButton";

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
      display: "flex",
      flexWrap: "wrap",
      gap: "0.5rem",
      marginBottom: "0.5rem",
      alignItems: "center"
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
  { name: "CashmanagementTableContainer" }
);

const StoreListTable = ({
  rows = [],
  columns = [],
  pageInfo = {},
  refetch,
  setRowsPerPage,
  setIsReversing,
  setCurrentCursor,
  rowsPerPage,
  totalCount,
  loading,
  handleConfirm,
  setFilters,
  setDateRange,
  dateRange,
  exportId,
  exportToExcelLoading
}: {
  rows: any[];
  columns: any[];
  pageInfo: any;
  refetch: any; // For refetching data on page change
  setRowsPerPage: any;
  setIsReversing: any;
  setCurrentCursor: any;
  rowsPerPage: any;
  totalCount: any;
  loading: any;
  handleConfirm: any;
  setFilters: any;
  setDateRange: any;
  dateRange: DateRange;
  exportId: any;
  exportToExcelLoading: any;
}) => {
  const classes = useStyles();
  const [open, setOpen] = React.useState(false);
  const [page, setPage] = useState(0);
  const tabs = [{ count: rows.length, value: "", label: "All" }];
  const toggle = () => setOpen(!open);
  const theme = useTheme();

  const handleNextPage = () => {
    // setPage(newPage);
    // // Trigger refetch with updated pagination
    // if (pageInfo?.endCursor) {
    //   refetch({
    //     after: pageInfo.endCursor, // Pass the cursor to the query for the next page
    //     first: rowsPerPage
    //   });
    // }
    if (pageInfo?.hasNextPage) {
      setCurrentCursor(pageInfo?.endCursor);
      setIsReversing(false);
      setPage(prev => prev + 1);
      refetch();
    }
  };
  const handlePrevPage = () => {
    if (pageInfo?.hasPreviousPage) {
      setCurrentCursor(pageInfo?.startCursor);
      setIsReversing(true);
      setPage(prev => prev - 1);
      refetch();
    }
  };
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
    setCurrentCursor(null);
    setIsReversing(false);
    refetch();
  };

  // const visibleRows = React.useMemo(
  //   () => [...rows].slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
  //   [page, rowsPerPage, rows, rows.length]
  // );

  const handleDateChange = range => {
    // errors.dateRange = null;
    setDateRange(range);
  };

  return (
    <Box className={classes.container}>
      <Stack
        direction="row"
        justifyContent={"space-between"}
        alignItems={"center"}
        sx={{ padding: "0 1rem" }}
      >
        <Tabs
          aria-label="basic tabs example"
          indicatorColor="primary"
          textColor="primary"
          sx={{
            fontFamily: "Inter",
            fontSize: 15.56,
            fontWeight: 500,
            lineHeight: 24.42,
            textAlign: "left",
            textTransform: "capitalize",
            "& .MuiButtonBase-root": {
              minHeight: "65px"
            },
            "& .MuiTabs-indicator": {
              height: 4,
              color: theme?.palette?.primary?.main,
              backgroundColor: theme?.palette?.primary?.main,
              textTransform: "capitalize",
              left: "25px"
            },
            "& .MuiTab-root.Mui-selected": {
              fontWeight: 500,
              color: theme?.palette?.primary?.main,
              textTransform: "capitalize",
              lineHeight: "24.42px",
              left: "25px"
            }
          }}
          value={status || ""}
          variant="scrollable"
        >
          {tabs.map(tab => (
            <Tab
              icon={
                <Chip
                  label={tab.count}
                  size="small"
                  sx={{
                    width: "80%",
                    margin: "auto",
                    height: 26.67,
                    fontWeight: 500,
                    color: "#212636",
                    padding: "3.33px 4.44px",
                    borderRadius: "8.89px",
                    fontSize: "14.44px",
                    letterSpacing: "0.18px",
                    backgroundColor: "#F1F1F4",
                    fontFamily: "Inter"
                  }}
                />
              }
              iconPosition="end"
              key={tab.value}
              label={tab.label}
              tabIndex={0}
              value={tab.value}
              sx={{ fontSize: "15.56px" }}
            />
          ))}
        </Tabs>
        {/* <Box>
          <ButtonMui
            buttonType="primary"
            onClick={handleConfirm}
            sx={{
              fontSize: "15.5px",
              height: "40px",
              width: "112px",
              fontWeight: 500,
              fontFamily: "Inter"
            }}
            disabled={exportToExcelLoading}
          >
            {" "}
            <Plus size={18} style={{ marginRight: "5px" }} /> Export
          </ButtonMui>
        </Box> */}
        <ExportButton exportId={exportId} handleFunction={handleConfirm} isIcon={true}/>
      </Stack>
      <Stack
        className={classes.filterBox}
        direction={"row"}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Box className={classes.filterButtonContainer}>
          {/* <SelectStoreFilter /> */}
          <FilterSelectButton
            filterKey="status"
            label="Store Status"
            menuItems={[
              { key: "All", value: "All" },
              { key: "Live", value: "LIVE" },
              { key: "Terminated", value: "TERMINATED" },
              { key: "Suspended", value: "SUSPENDED" },
              { key: "Trial", value: "TRIAL" }
            ]}
            setFilterObject={setFilters}
            handleApply={() => {}}
          />
          <DateRangeSelector
            dateRange={dateRange}
            handleDateChange={handleDateChange}
          />
          {/* <ButtonMui
            buttonType="secondary"
            className={classes.filterButton}
            onClick={toggle}
            sx={{ fontSize: "15.5px", height: "40px", minWidth: "100px" }}
          >
            {dateRange?.startDate && dateRange?.endDate ? (
              <>
                <MinusCircle size={22} style={{ marginRight: "8px" }} /> Date:
                <Typography
                  sx={{
                    fontSize: "15.56px",
                    color: "rgba(168, 200, 32, 1)",
                    marginLeft: "4px"
                  }}
                  variant="body1"
                >
                  {moment(dateRange?.startDate).format("DD MMM YYYY")} -{" "}
                  {moment(dateRange?.endDate).format("DD MMM YYYY")}
                </Typography>
              </>
            ) : (
              <>
                <PlusCircle size={22} style={{ marginRight: "8px" }} /> Date
              </>
            )}
          </ButtonMui> */}
          {/* <Box className={classes.datePickerOverlay}>
            <DateRangePicker
              open={open}
              toggle={toggle}
              wrapperClassName={classes.dateRangePicker}
              onChange={range => setDateRange(range)}
              maxDate={new Date()}
            />
          </Box> */}
          {/* <PaymentFilter /> */}
          <FilterSelectButton
            filterKey="paymentType"
            label="Payment Type"
            menuItems={[
              { key: "All", value: "All" },
              { key: "Cash", value: "CASH" },
              { key: "Online", value: "ONLINE" }
            ]}
            setFilterObject={setFilters}
            handleApply={() => {}}
          />
        </Box>
      </Stack>
      {/* {loading ? (
        <Box
          sx={{
            width: "100%",
            height: "200px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <CircularProgress sx={{ color: "#635BFF" }} />
        </Box>
      ) : ( */}
      <DataTable loading={loading} rows={rows} columns={columns} />
      {/* )} */}
      <TablePagination
        rowsPerPageOptions={[5, 10, 20, 50]}
        component="div"
        className={classes.tablePagination}
        count={totalCount}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={(event, newPage) => {
          if (newPage > page) {
            handleNextPage();
          } else {
            handlePrevPage();
          }
        }}
        onRowsPerPageChange={handleChangeRowsPerPage}
        slotProps={{
          actions: {
            nextButton: {
              disabled: !pageInfo?.hasNextPage || loading
            },
            previousButton: {
              disabled: !pageInfo?.hasPreviousPage || loading
            }
          }
        }}
      />
    </Box>
  );
};

export default StoreListTable;
