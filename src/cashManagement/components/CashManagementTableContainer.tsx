import React, { useState } from "react";
import CashManagementTable from "./CashManagementTable";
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
  PencilSimpleLine
} from "@phosphor-icons/react";
import { DateRange } from "materialui-daterange-picker";
import moment from "moment-timezone";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";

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
  { name: "CashmanagementTableContainer" }
);

const CashManagementTableContainer = ({
  rows = [],
  columns = [],
  enableLogs = false,
  enablePrint = false,
  enableEdit = false,
  tabs = null,
  extraFilters = <></>
}: {
  rows: any[];
  columns: any[];
  tabs: { count: number; value: string; label: string } | null;
  enableLogs?: boolean;
  enablePrint?: boolean;
  enableEdit?: boolean;
  extraFilters?: React.ReactChild;
}) => {
  const classes = useStyles();
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(0);
  const [open, setOpen] = React.useState(false);
  const [dateRange, setDateRange] = React.useState<DateRange>({});
  const toggle = () => setOpen(!open);
  const theme = useTheme();
  const dateSelected = dateRange?.startDate && dateRange?.endDate;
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
        className={classes.containerBox}
      >
        {/* <Tabs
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
                    width: "100%",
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
        </Tabs> */}
        {tabs ? (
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
                color: "#A8C820",
                marginBottom: "0.8rem"
              }}
              variant="body1"
            >
              {tabs?.label}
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
              {tabs?.count}
            </Typography>
          </Box>
        ) : (
          <Box sx={{ minHeight: "4rem" }}></Box>
        )}
        <Box className={classes.Buttons}>
          {enablePrint ? (
            <ButtonMui
              buttonType="secondary"
              onClick={() => window.print()}
              sx={{
                fontSize: "15.5px",
                height: "40px",
                width: "98px",
                color: "rgba(67, 74, 96, 1)",
                borderColor: "rgba(67, 74, 96, 0.5)",
                backgroundColor: "rgba(99, 91, 255, 0.08)",
                marginRight: 1,
                [theme.breakpoints.down("sm")]: {
                  width: "94px"
                }
              }}
            >
              {" "}
              <Printer size={24} style={{ marginRight: "5px" }} /> Print
            </ButtonMui>
          ) : (
            <></>
          )}
          {enableEdit ? (
            <ButtonMui
              buttonType="secondary"
              sx={{
                fontSize: "15.5px",
                height: "40px",
                width: "90px",
                color: "rgba(67, 74, 96, 1)",
                borderColor: "rgba(67, 74, 96, 0.5)",
                backgroundColor: "rgba(99, 91, 255, 0.08)",
                marginRight: 1
              }}
            >
              {" "}
              <PencilSimpleLine size={24} style={{ marginRight: "5px" }} /> Edit
            </ButtonMui>
          ) : (
            <></>
          )}
          <ButtonMui
            buttonType="primary"
            sx={{
              fontSize: "15.5px",
              height: "40px",
              width: "112px",
              [theme.breakpoints.down("sm")]: {
                width: "95px"
              }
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
          {/* <ButtonMui
            buttonType="secondary"
            className={classes.filterButton}
            onClick={toggle}
            sx={{
              fontSize: "15.5px",
              height: "40px",
              minWidth: "100px"
            }}
          >
            {" "}
            {dateSelected ? (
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
          <DateRangeSelector
            dateRange={dateRange}
            handleDateChange={handleDateChange}
          />
          {/* <Box className={classes.datePickerOverlay}>
             <DateRangePicker
              open={open}
              toggle={toggle}
              maxDate={new Date()}
              wrapperClassName={classes.dateRangePicker}
              onChange={range => setDateRange(range)}
            /> 
          </Box> */}
          <>{extraFilters}</>
        </Box>
        {enableLogs ? (
          <Box>
            <Typography
              variant="body1"
              sx={{
                [theme.breakpoints.down("sm")]: {
                  textAlign: "start",
                  marginTop: "0.3rem !important"
                }
              }}
              className={classes.userLogs}
            >
              Generated by AnuragMishra @21 May 2024 4:30:18 PM
            </Typography>
          </Box>
        ) : (
          <></>
        )}
      </Stack>
      <CashManagementTable rows={visibleRows} columns={columns} />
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

export default CashManagementTableContainer;
