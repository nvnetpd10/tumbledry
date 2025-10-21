import { makeStyles } from "@material-ui/core";
import { useTheme } from "@material-ui/core/styles";
import {
  Box,
  Button,
  Collapse,
  IconButton,
  InputAdornment,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { styled } from "@mui/material/styles";
import { UserSwitch } from "@phosphor-icons/react";
import { ListNumbers, Person, X } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import { DateRange } from "materialui-daterange-picker";
import moment from "moment-timezone";
import React, { useMemo, useRef, useState } from "react";

const useStyles = makeStyles(
  theme => ({
    filterButton: {
      backgroundColor: "#FFF !important",
      border: "1px solid rgba(67, 74, 96, 0.5) !important",
      color: "rgba(67, 74, 96, 1) !important"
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
      right: 10,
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
  { name: "OrderLogDialog" }
);

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2)
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1)
  },
  "& .MuiDialog-paper": {
    [theme.breakpoints.up("md")]: {
      minWidth: "50rem",
      minHeight: "40rem"
    }
  }
}));
const OrderLogDialog = ({ handleClose, open }) => {
  const theme = useTheme();
  const classes = useStyles();
  const columns = [
    {
      formatter: (row): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{ fontSize: "14px", fontWeight: 600 }}
            marginLeft="0px !important"
          >
            {row?.orderNo}
          </Typography>
        </Stack>
      ),
      name: "Order No.",
      width: "150px"
    },
    {
      formatter: (row): React.ReactElement => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{ fontSize: "14px", fontWeight: 600 }}
            marginLeft="0px !important"
          >
            {row?.orderDate}
          </Typography>
        </Stack>
      ),
      name: "Order Date",
      width: "150px"
    },
    {
      formatter: row => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <ListNumbers
            size={20}
            onClick={() => handleToggleOrderHistory(row.orderNo)}
            style={{ cursor: "pointer" }}
          />
        </Stack>
      ),
      name: "View Edit History",
      width: "150px"
    },
    {
      formatter: row => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <UserSwitch
            size={20}
            onClick={() => handleToggleOrderTransition(row.orderNo)}
            style={{ cursor: "pointer" }}
          />
        </Stack>
      ),
      name: "Order Transition",
      width: "150px"
    }
  ];
  const orders = [
    {
      orderNo: "ORD123",
      orderDate: "2025-01-08",
      orderHistory: [
        {
          orderNo: "ORD345",
          bookedOrEditedBy: "John Doe",
          bookedOrEditedDate: "2025-01-08",
          orderTransition: "A -> B",
          orderDate: "2025-01-08"
        },
        {
          orderNo: "ORD567",
          bookedOrEditedBy: "Jane Smith",
          bookedOrEditedDate: "2025-01-08",
          orderTransition: "B -> C",
          orderDate: "2025-01-08"
        }
      ],
      orderTransition: [
        {
          user: "John Doe",
          date: "2025-01-08",
          time: "10:00 AM",
          screenName: "Order Creation",
          details: "Order Created"
        },
        {
          user: "John Doe",
          date: "2025-01-08",
          time: "10:30 AM",
          screenName: "Order Editing",
          details: "Order Edited"
        },
        {
          user: "Jane Smith",
          date: "2025-01-08",
          time: "11:00 AM",
          screenName: "Order Approval",
          details: "Order Approved"
        }
      ]
    },
    {
      orderNo: "ORD124",
      orderDate: "2025-01-08",
      orderHistory: [
        {
          orderNo: "ORD988",
          bookedOrEditedBy: "John Doe",
          bookedOrEditedDate: "2025-01-08",
          orderTransition: "A -> B",
          orderDate: "2025-01-08"
        },
        {
          orderNo: "ORD987",
          bookedOrEditedBy: "Jane Smith",
          bookedOrEditedDate: "2025-01-08",
          orderTransition: "B -> C",
          orderDate: "2025-01-08"
        }
      ],
      orderTransition: [
        {
          user: "John Doe",
          date: "2025-01-08",
          time: "10:00 AM",
          screenName: "Order Creation",
          details: "Order Created"
        },
        {
          user: "John Doe",
          date: "2025-01-08",
          time: "10:30 AM",
          screenName: "Order Editing",
          details: "Order Edited"
        },
        {
          user: "Jane Smith",
          date: "2025-01-08",
          time: "11:00 AM",
          screenName: "Order Approval",
          details: "Order Approved"
        }
      ]
    },
    {
      orderNo: "ORD125",
      orderDate: "2025-01-08",
      orderHistory: [
        {
          orderNo: "ORD3473",
          bookedOrEditedBy: "John Doe",
          bookedOrEditedDate: "2025-01-08",
          orderTransition: "A -> B",
          orderDate: "2025-01-08"
        },
        {
          orderNo: "ORD9872",
          bookedOrEditedBy: "Jane Smith",
          bookedOrEditedDate: "2025-01-08",
          orderTransition: "B -> C",
          orderDate: "2025-01-08"
        }
      ],
      orderTransition: [
        {
          user: "John Doe",
          date: "2025-01-08",
          time: "10:00 AM",
          screenName: "Order Creation",
          details: "Order Created"
        },
        {
          user: "John Doe",
          date: "2025-01-08",
          time: "10:30 AM",
          screenName: "Order Editing",
          details: "Order Edited"
        },
        {
          user: "Jane Smith",
          date: "2025-01-08",
          time: "11:00 AM",
          screenName: "Order Approval",
          details: "Order Approved"
        }
      ]
    }
  ];
  const [showOrderHistory, setShowOrderHistory] = useState(null);
  const [showOrderTransition, setShowOrderTransition] = useState(null);
  const [dateDialog, setDateDialog] = React.useState(false);
  const [dateRange, setDateRange] = React.useState<DateRange>({});
  // const dateSelected = dateRange?.startDate && dateRange?.endDate;
  const toggle = () => setDateDialog(!dateDialog);

  const handleToggleOrderHistory = orderNo => {
    setShowOrderHistory(showOrderHistory === orderNo ? null : orderNo);
    setShowOrderTransition(null); // Hide Order Transition when Order History is shown
  };

  const handleToggleOrderTransition = orderNo => {
    setShowOrderTransition(showOrderTransition === orderNo ? null : orderNo);
    setShowOrderHistory(null); // Hide Order History when Order Transition is shown
  };

  const handleDateChange = range => {
    setDateRange(range);
  };
  return (
    <BootstrapDialog
      onClose={handleClose}
      aria-labelledby="customized-dialog-title"
      open={open}
    >
      <DialogTitle
        variant="h5"
        sx={{ mr: 6, p: 2, color: "orange", fontWeight: "bold" }}
        id="customized-dialog-title"
      >
        Order Log
      </DialogTitle>
      <IconButton
        aria-label="close"
        onClick={handleClose}
        sx={theme => ({
          position: "absolute",
          right: 8,
          top: 8,
          color: theme.palette.grey[500]
        })}
      >
        <X size={20} />
      </IconButton>
      <DialogContent>
        <Stack spacing={3}>
          <Box
            display={"flex"}
            sx={{ justifyContent: "space-between", alignItems: "center" }}
          >
            <Typography color={"orange"} fontWeight={600}>
              Order No. 1027
            </Typography>

            <DateRangeSelector
              dateRange={dateRange}
              handleDateChange={handleDateChange}
            />
          </Box>

          <TableContainer
            sx={{
              backgroundColor: "rgba(220, 223, 228, 0.2)"
            }}
          >
            <Table>
              <TableHead>
                <TableRow>
                  {columns.map(column => (
                    <TableCell
                      key={column.name}
                      align="left"
                      sx={{
                        border: "1px solid #DCDFE4",
                        fontSize: "14px",
                        fontWeight: "600",
                        minWidth: column.width
                      }}
                    >
                      {column.name}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {orders.map(row => (
                  <React.Fragment key={row.orderNo}>
                    <TableRow hover>
                      {columns.map((column, index) => (
                        <TableCell
                          key={column.name}
                          sx={{
                            border:
                              (showOrderHistory === row.orderNo &&
                                index === 2) ||
                              (showOrderTransition === row.orderNo &&
                                index === 3)
                                ? `2px solid ${theme.palette.primary.main}`
                                : "1px solid #DCDFE4",
                            borderBottom:
                              (showOrderHistory === row.orderNo &&
                                index === 2) ||
                              (showOrderTransition === row.orderNo &&
                                index === 3)
                                ? "2px solid rgba(220, 223, 228, 0.2)"
                                : "1px solid rgba(220, 223, 228, 0.2)"
                          }}
                        >
                          {column.formatter(row)}
                        </TableCell>
                      ))}
                    </TableRow>

                    {/* Order History Table */}
                    {showOrderTransition === row.orderNo && (
                      <TableRow
                        sx={{
                          bgcolor: "rgba(220, 223, 228, 0.2)",
                          border: `2px solid ${theme.palette.primary.main}`
                        }}
                      >
                        <TableCell colSpan={columns.length}>
                          <Table size="small">
                            <TableHead>
                              <TableRow>
                                <TableCell
                                  sx={{
                                    fontSize: "14px",
                                    fontWeight: "600",
                                    color: "#008080"
                                  }}
                                >
                                  User
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontSize: "14px",
                                    fontWeight: "600",
                                    color: "#008080"
                                  }}
                                >
                                  Date
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontSize: "14px",
                                    fontWeight: "600",
                                    color: "#008080"
                                  }}
                                >
                                  Time
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontSize: "14px",
                                    fontWeight: "600",
                                    color: "#008080"
                                  }}
                                >
                                  Screen Name
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontSize: "14px",
                                    fontWeight: "600",
                                    color: "#008080"
                                  }}
                                >
                                  Details
                                </TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {row.orderTransition.map((transition, index) => (
                                <TableRow key={index}>
                                  <TableCell>{transition.user}</TableCell>
                                  <TableCell>{transition.date}</TableCell>
                                  <TableCell>{transition.time}</TableCell>
                                  <TableCell>{transition.screenName}</TableCell>
                                  <TableCell>{transition.details}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </TableCell>
                      </TableRow>
                    )}

                    {/* Order History Table */}
                    {showOrderHistory === row.orderNo && (
                      <TableRow
                        sx={{
                          bgcolor: "rgba(220, 223, 228, 0.2)",
                          border: "2px solid #A8C820"
                        }}
                      >
                        <TableCell colSpan={columns.length}>
                          <Table size="small">
                            <TableHead>
                              <TableRow>
                                <TableCell
                                  sx={{
                                    fontSize: "14px",
                                    fontWeight: "600",
                                    color: "#008080"
                                  }}
                                >
                                  Order No.
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontSize: "14px",
                                    fontWeight: "600",
                                    color: "#008080"
                                  }}
                                >
                                  Booked/Edited By
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontSize: "14px",
                                    fontWeight: "600",
                                    color: "#008080"
                                  }}
                                >
                                  Booked/Edited Date
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontSize: "14px",
                                    fontWeight: "600",
                                    color: "#008080"
                                  }}
                                >
                                  Order Transition
                                </TableCell>
                                <TableCell
                                  sx={{
                                    fontSize: "14px",
                                    fontWeight: "600",
                                    color: "#008080"
                                  }}
                                >
                                  Order Date
                                </TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {row.orderHistory.map((history, index) => (
                                <TableRow key={index}>
                                  <TableCell>{history.orderNo}</TableCell>
                                  <TableCell>
                                    {history.bookedOrEditedBy}
                                  </TableCell>
                                  <TableCell>
                                    {history.bookedOrEditedDate}
                                  </TableCell>
                                  <TableCell>
                                    {history.orderTransition}
                                  </TableCell>
                                  <TableCell>{history.orderDate}</TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Stack>
      </DialogContent>
      <DialogActions></DialogActions>
    </BootstrapDialog>
  );
};

export default OrderLogDialog;
