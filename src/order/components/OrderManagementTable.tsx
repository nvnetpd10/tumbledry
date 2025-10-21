import { makeStyles } from "@material-ui/core";
import {
  Box,
  Checkbox,
  Collapse,
  IconButton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  Toolbar,
  Typography
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import Tooltip from "@mui/material/Tooltip";
import {
  ArrowCounterClockwise,
  ArrowUUpLeft,
  CaretDown,
  CaretUp,
  Check,
  CheckFat,
  CurrencyInr,
  Eye,
  Info,
  Invoice,
  Notebook,
  NotePencil,
  Pencil,
  QrCode,
  Truck,
  XCircle
} from "@phosphor-icons/react";
import { extractDateFromTimeStamp } from "@saleor/auth";
import NoResultsFoundBox from "@saleor/components/NoResultsFoundBox";
import useNotifier from "@saleor/hooks/useNotifier";
import {
  OrderAction,
  OrderLineAction,
  OrderLineStatusEnum,
  OrderSortField,
  OrderStatus
} from "@saleor/types/globalTypes";
import moment from "moment-timezone";
import React, {
  forwardRef,
  useImperativeHandle,
  useMemo,
  useState
} from "react";
import { globalFonts } from "@saleor/theme";

import TableSkeleton from "../../components/TableSkeleton";
import { useOrderCancel } from "../mutations";
import OrderAcceptPaymentDialog from "./OrderAcceptPaymentDialog";
import OrderBillViewDialog from "./OrderBillViewDialog";
import OrderCancelOrderDialog from "./OrderCancelOrderDialog";
import OrderEditOrderDialog from "./OrderEditOrderDialog";
import OrderInvalidActionDialog from "./OrderInvalidActionDialog";
import OrderLogDialog from "./OrderLogDialog";
import OrderMarkAsCompleteDialog from "./OrderMarkAsCompleteDialog";
import OrderQrTicketDialog from "./OrderQrTicketDialog";
import OrderReturnOrderDialog from "./OrderReturnOrderDialog";
import OrderWorkshopSummaryDialog from "./OrderWorkshopSummaryDialog";
import OrderPdfViewer from "@saleor/CreateOrder/components/OrderPdfViewer";
import { useHistory } from "react-router";
import { ordersManagement } from "../urls";
import { useTheme } from "@material-ui/core";
import OrderManagementActions from "./OrderManagementActions";

export interface OrderPrototype {
  orderNo: string;
  dueDate: string;
  barcode: string;
  customer: string;
  garmentCount: number;
  garmentStatus: string;
  orderAmount: number;
  orderBalanceAmount: number;
  orderDate: string;
  service: string;
  reasonOfReturn: string;
  isEdited: boolean;
  status: string;
  subStatus: string;
  readyDate: string;
  actions: string;
  invoiceTemplate: string;
  garments: Array<{
    garmentName: string;
    barcode: string;
    customer: string;
    dueDate: string;
    status: string;
    pickupDate: string;
    readyOn: string;
    service: string;
    actions: string[];
    garmentCount: string;
  }>;
}

const useStyles = makeStyles(
  theme => ({
    container: {
      border: "1.11px solid rgba(220, 223, 228, 1)",
      borderRadius: "22px",
      backgroundColor: "white"
    },
    tooltipLine: {
      display: "flex",
      gap: "0.5rem",
      paddingBottom: "0.5rem"
    },
    selectedRow: {
      backgroundColor: "#fcecd4ff !important"
    }
  }),
  {
    name: "OrderManagementTable"
  }
);

const OrderTable = forwardRef(
  (
    {
      rows,
      selectOrders,
      selected,
      isMultiOrderPage,
      orderListLoadMore,
      orderListRefetch,
      pagination,
      totalCount,
      customerLoading,
      sortBy,
      setSortBy,
      bulkOrderLineStatusUpdate,
      bulkOrderStatusUpdate,
      page,
      setPage,
      rowsPerPage,
      setRowsPerPage,
      handleLineClick,
      setOpenDialog
    }: {
      rows: OrderPrototype[];
      selectOrders: Function;
    },
    ref
  ) => {
    const classes = useStyles();
    const [order, setOrder] = useState<"ASC" | "DESC">(sortBy.direction);
    const [orderBy, setOrderBy] = useState<keyof OrderPrototype>(sortBy.field);
    const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
    const [qrDialogOpen, setQrDialogOpen] = React.useState(false);
    const [selectedRow, setSelectedRow] = useState(null);
    const [paymentDialogOpen, setPaymentDialogOpen] = React.useState(false);
    const [returnDialogOpen, setReturnDialogOpen] = React.useState(false);
    const [returnItem, setReturnItem] = React.useState(null);
    const [markedDialogOpen, setMarkedDialogOpen] = React.useState(false);
    const [cancelDialogOpen, setCancelDialogOpen] = React.useState(false);
    const [editDialogOpen, setEditDialogOpen] = React.useState("");
    const [orderLogDialogOpen, setOrderLogDialogOpen] = React.useState(false);
    const [workshopSummaryDialog, setWorkshopSummaryDialog] = React.useState(
      false
    );
    const [markLoading, setMarkLoading] = React.useState(false);
    const [cancelItem, setCancelItem] = React.useState(null);
    const notify = useNotifier();
    const theme = useTheme();
    const [
      isInvalidActionDialogOpen,
      setIsInvalidActionDialogOpen
    ] = React.useState(false);
    const navigate = useHistory();
    const [billViewRawInvoice, setBillViewRawInvoice] = React.useState<
      string | null
    >(null);
    const handleReturnDialogOpen = order => {
      if (
        order.status == OrderLineStatusEnum.AT_WORKSHOP ||
        order.status == OrderLineStatusEnum.IN_PROCESS
      ) {
        setReturnDialogOpen(true);
      } else {
        setIsInvalidActionDialogOpen(true);
      }
      setReturnItem(order?.id);
    };

    const [openNewDialog, setOpenNewDialog] = React.useState<OpenDialogProps>({
      enable: false,
      title: null,
      message: null,
      dialog: null,
      submit: () => {},
      closeDialog: () => {},
      props: {}
    });

    const [orderCancel, orderCancelResult] = useOrderCancel({
      onCompleted: result => {
        const error = result?.orderCancel?.orderErrors;
        if (error?.length > 0) {
          notify({
            status: "error",
            text: error[0]?.message,
            defaultMessage: "Error updating order status to cancel"
          });
        } else {
          notify({
            status: "success",
            text: "Order Cancelled Successfully",
            defaultMessage: "Order Cancelled Successfully"
          });
          orderListRefetch();
          setPage(0);
        }
      },
      onError: error => {
        console.error("Order Cancel Error", error);
        notify({
          status: "error",
          text: error.message,
          defaultMessage: "Error updating order Cancel"
        });
      }
    });

    const handleClose = () => {
      setReturnDialogOpen(false);
      setMarkedDialogOpen(false);
      setQrDialogOpen(false);
      setWorkshopSummaryDialog(false);
      setPaymentDialogOpen(false);
      setCancelDialogOpen(false);
      setEditDialogOpen("");
      setBillViewRawInvoice(null);
      setReturnItem(null);
      setOrderLogDialogOpen(false);
      setIsInvalidActionDialogOpen(false);
    };

    const handleAcceptPayment = (row: OrderPrototype) => {
      setOpenNewDialog({
        enable: true,
        dialog: "payment",
        title: "Accept Payment",
        message: null,
        submit: handleClose,
        closeDialog: handleClose,
        props: {
          order: row,
          amount: row?.totalBalance?.amount,
          dialogStyles: {
            "& .MuiDialog-paper": {
              width: "auto", // allow growing based on content
              maxWidth: "unset", // remove MUI's default 600px max
              [theme.breakpoints.up("md")]: {
                minWidth: "40rem"
              }
            },
            "& .MuiDialogContent-root": {
              maxHeight: "60vh", // enable scrolling
              overflowY: "auto" // enable scrollbar
            }
          }
        }
      });
    };

    // setOpenDialog(prev => ({...prev,props:{...prev.props,amount:}}))

    const handleDialogClose = () => {
      setOpenNewDialog({
        enable: false,
        title: null,
        message: null,
        dialog: null,
        submit: () => {},
        closeDialog: () => {},
        props: {}
      });
    };

    const handleRequestSort = (property: keyof OrderPrototype) => {
      const isAsc = orderBy === property && order === "ASC";
      setOrder(isAsc ? "DESC" : "ASC");
      setOrderBy(property);
      setPage(0);
      setSortBy({ direction: isAsc ? "DESC" : "ASC", field: property });
    };

    useImperativeHandle(ref, () => ({
      deSelectAll: () => {
        selectOrders([]);
      }
    }));

    const handleSelectAllClick = (
      event: React.ChangeEvent<HTMLInputElement>
    ) => {
      if (event.target.checked) {
        const newSelected = rows.map(row => ({
          orderId: row.id,
          orderStatus: row.status,
          lineIds:
            row?.lines?.map(line => ({ id: line.id, status: line.status })) ||
            []
        }));

        selectOrders(newSelected);
        return;
      }

      selectOrders([]);
    };

    const handleClick = (event: React.MouseEvent, row: OrderPrototype) => {
      event.stopPropagation();

      const newSelected = [...selected];
      const index = newSelected.findIndex(
        selectedRow => selectedRow?.orderId === row?.id
      );

      if (index > -1) {
        newSelected.splice(index, 1);
      } else {
        newSelected.push({
          orderId: row.id,
          lineIds:
            row?.lines?.map(line => ({ id: line.id, status: line.status })) ||
            []
        });
      }
      selectOrders(newSelected);
    };

    const handleChangePage = (event: unknown, newPage: number) => {
      const currentPage = newPage + 1;
      const totalRows = currentPage * rowsPerPage;
      if (totalRows > rows?.length && pagination?.hasNextPage) {
        orderListLoadMore(
          (previousResults: any, fetchMoreResult: any) => ({
            orders: {
              ...fetchMoreResult?.orders,
              edges: [
                ...previousResults?.orders?.edges,
                ...fetchMoreResult?.orders?.edges
              ]
            }
          }),
          {
            first: rowsPerPage,
            after: pagination?.endCursor
          }
        );
      }
      setPage(newPage);
    };

    const handleChangeRowsPerPage = (
      event: React.ChangeEvent<HTMLInputElement>
    ) => {
      const rowsPerPageNew = parseInt(event.target.value, 10);
      if (rows?.length < rowsPerPageNew && pagination?.hasNextPage) {
        const rowsDiff = rowsPerPageNew - rowsPerPage;
        orderListLoadMore(
          (previousResults: any, fetchMoreResult: any) => ({
            orders: {
              ...fetchMoreResult?.orders,
              edges: [
                ...previousResults?.orders?.edges,
                ...fetchMoreResult?.orders?.edges
              ]
            }
          }),
          {
            first: rowsDiff,
            after: pagination?.endCursor
          }
        );
      }
      setRowsPerPage(parseInt(event.target.value, 10));
      setPage(0);
    };

    const handleExpandClick = (key: string) => {
      const newExpandedRows = new Set(expandedRows);
      if (newExpandedRows.has(key)) {
        newExpandedRows.delete(key);
      } else {
        newExpandedRows.add(key);
      }
      setExpandedRows(newExpandedRows);
    };

    const handleCancelDialogOpen = row => {
      setCancelDialogOpen(true);
      setCancelItem(row);
    };

    const isSelected = (row: OrderPrototype) =>
      selected.some(
        selectedRow =>
          selectedRow.orderId === row.id &&
          selectedRow.lineIds.length === row.lines.length
      );

    const isLineSelected = (parentId: any, line: any) => {
      const parent = selected.find(item => item.orderId === parentId);
      return parent ? parent.lineIds.some(l => l.id === line) : false;
    };

    const sortedRows = useMemo(
      () =>
        [...rows].sort((a, b) => {
          if (a[orderBy] < b[orderBy]) {
            return order === "ASC" ? -1 : 1;
          }
          if (a[orderBy] > b[orderBy]) {
            return order === "ASC" ? 1 : -1;
          }
          return 0;
        }),
      [rows, order, orderBy]
    );

    const visibleRows = useMemo(
      () => rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
      [rows, page, rowsPerPage]
    );

    const columns = [
      {
        formatter: (row: OrderPrototype): React.ReactElement => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{
                fontSize: "14px",
                fontWeight: 600,
                textDecoration: "underline",
                cursor: "pointer",
                fontFamily: `${globalFonts.poppins} !important`
              }}
              marginLeft="0px !important"
              onClick={() => {
                if (row?.totalGarments > 0) {
                  navigate.push(`${ordersManagement}${row?.id}`);
                }
              }}
            >
              {row?.number}
            </Typography>
            {/* {row?.lines?.length > 0 && (
              <IconButton
                size="small"
                onClick={() =>
                  handleExpandClick(`${row?.number}-${row?.barcode}`)
                }
              >
                {expandedRows.has(`${row?.number}-${row?.barcode}`) ? (
                  <CaretUp size={20} />
                ) : (
                  <CaretDown size={20} />
                )}
              </IconButton>
            )} */}
          </Stack>
        ),
        name: "Order No.",
        // key: OrderSortField.NUMBER,
        width: "150px"
      },
      {
        formatter: (row: OrderPrototype): React.ReactElement => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                fontFamily: `${globalFonts.poppins} !important`
              }}
              marginLeft="0px !important"
            >
              {(moment(row?.created).isValid() &&
                moment(row?.created).format("DD-MM-YYYY")) ||
                "--"}
            </Typography>
          </Stack>
        ),
        name: "Order Date",
        // key: OrderSortField.CREATION_DATE,
        width: "150px"
      },
      {
        formatter: (row: OrderPrototype): React.ReactElement => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                fontFamily: `${globalFonts.poppins} !important`
              }}
              marginLeft="0px !important"
            >
              {(moment(row?.deliveryDate).isValid() &&
                moment(row?.deliveryDate).format("DD-MM-YYYY")) ||
                "--"}
            </Typography>
          </Stack>
        ),
        name: "Due Date",
        key: OrderSortField.DELIVERY_DATE,
        width: "150px"
      },

      {
        formatter: (row: OrderPrototype): React.ReactElement => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                fontFamily: `${globalFonts.poppins} !important`
              }}
              marginLeft="0px !important"
            >
              {row?.user?.firstName} {row?.user?.lastName}
            </Typography>
          </Stack>
        ),
        name: "Customer",
        key: OrderSortField.CUSTOMER,
        width: "200px"
      },
      {
        formatter: (row: OrderPrototype): React.ReactElement => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                fontFamily: `${globalFonts.poppins} !important`
              }}
              marginLeft="0px !important"
            >
              {row?.user?.phone}
            </Typography>
          </Stack>
        ),
        name: "Mobile No.",
        // key: OrderSortField.CUSTOMER,
        width: "200px"
      },
      {
        formatter: (row: OrderPrototype): React.ReactElement => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                fontFamily: `${globalFonts.poppins} !important`
              }}
              marginLeft="0px !important"
            >
              {row?.totalGarments}
            </Typography>
          </Stack>
        ),
        name: "Garment",
        // key: OrderSortField.TOTAL_GARMENTS,
        width: "170px"
      },
      {
        formatter: (row: OrderPrototype): React.ReactElement => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                fontFamily: `${globalFonts.poppins} !important`
              }}
              marginLeft="0px !important"
            >
              {row?.service?.name}
            </Typography>
          </Stack>
        ),
        name: "Service",
        key: OrderSortField.SERVICE,
        width: "200px"
      },
      {
        formatter: (row: OrderPrototype, index): React.ReactElement => {
          const statusColors: Record<OrderStatus, string> = {
            [OrderStatus.IN_PROCESS]: "#CC8725",
            [OrderStatus.CANCELED]: "#ff0000",
            [OrderStatus.DISCARDED]: "",
            [OrderStatus.DRAFT]: "",
            [OrderStatus.FULFILLED]: "",
            [OrderStatus.AT_WORKSHOP]: "#B93A1E",
            [OrderStatus.PARTIALLY_FULFILLED]: "",
            [OrderStatus.UNFULFILLED]: "",
            [OrderStatus.UNPROCESSED]: "",
            [OrderStatus.RETURNED]: "#000000",
            [OrderStatus.READY]: "#2782C9",
            [OrderStatus.DELIVERED]: "#23C15B"
          };

          return (
            <Stack direction="column" spacing={2} sx={{ alignItems: "center" }}>
              <Box
                buttonType="secondary"
                sx={{
                  fontWeight: 500,
                  height: "fit-content",
                  border: `1px solid ${statusColors[row?.status] ||
                    "#CCCCCC"} !important`,
                  background: "transparent !important",
                  color: statusColors[row?.status] || "#000000",
                  padding: "0.75rem 1.5rem",
                  borderRadius: "12px",
                  fontFamily: `${globalFonts.poppins} !important`
                }}
              >
                {row?.statusDisplay}
              </Box>
              <Typography
                sx={{
                  fontSize: "12px",
                  color:
                    row?.subStatus?.toLowerCase() === "payment accepted"
                      ? "#0EBC93"
                      : row?.subStatus?.toLowerCase() === "payment pending"
                      ? "#FF0000"
                      : "inherit"
                }}
              >
                {row?.subStatus}
              </Typography>
            </Stack>
          );
        },
        name: "Order Status",
        key: OrderSortField.STATUS,
        width: "220px"
      },
      {
        formatter: (row: OrderPrototype): React.ReactElement => {
          return (
            <Stack
              direction="row"
              spacing={1}
              sx={{
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer"
              }}
            >
              {/* <Tooltip title="Order Invoice"> */}
              <Eye
                size={20}
                color="black"
                style={{ cursor: "pointer" }}
                onClick={() => {
                  setBillViewRawInvoice(row.invoiceTemplate);
                }}
              />
              {row?.actions.includes(OrderAction.ACCEPT_PAYMENT) && (
                // <Tooltip title="Accept Payment">
                <CurrencyInr
                  size={20}
                  color="black"
                  style={{ cursor: "pointer" }}
                  onClick={() => handleAcceptPayment(row)}
                />
                // </Tooltip>
              )}
              {row?.actions.includes(OrderAction.GENERATE_QR_TAG) && (
                // <Tooltip title="Print QR Tag">
                <QrCode
                  size={20}
                  color="black"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    setQrDialogOpen(true);
                    setSelectedRow(row);
                  }}
                />
                // </Tooltip>
              )}
              {row?.actions.includes(OrderAction.EDIT_ORDER_DETAILS) && (
                // <Tooltip title="Edit order details">
                <NotePencil
                  size={20}
                  color="black"
                  style={{ cursor: "pointer" }}
                  onClick={() => setEditDialogOpen("Inprocess")}
                />
                // </Tooltip>
              )}
              {row?.actions.includes(OrderAction.CANCEL) && (
                // <Tooltip title="Cancel">
                <XCircle
                  size={20}
                  color="black"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    handleCancelDialogOpen(row);
                  }}
                />
                // </Tooltip>
              )}
              {row?.actions.includes(OrderAction.MARK_AS_DELIVERED) && (
                // <Tooltip title="Mark as Delivered">
                <Truck
                  size={20}
                  color="black"
                  style={{ cursor: "pointer" }}
                  onClick={async () => {
                    // setMarkLoading(true);
                    // setMarkedDialogOpen(true);
                    try {
                      await bulkOrderStatusUpdate({
                        variables: {
                          reason: "Marked as delivered",
                          ids: [row.id],
                          status: OrderLineStatusEnum.DELIVERED
                        }
                      });
                    } finally {
                      orderListRefetch();
                      // setMarkLoading(false);
                    }
                  }}
                />
                // </Tooltip>
              )}
              {row?.actions.includes(OrderAction.VIEW_ORDER_HISTORY) && (
                // <Tooltip title="View order edit history">
                <Notebook
                  size={20}
                  color="black"
                  style={{ cursor: "pointer" }}
                  onClick={() => setOrderLogDialogOpen(!orderLogDialogOpen)}
                />
                // </Tooltip>
              )}

              {/* </Tooltip> */}

              {row?.actions.length === 0 && (
                <>
                  <Typography variant="body2">N/A</Typography>
                </>
              )}
            </Stack>
          );
        },
        name: (
          <Stack direction="row" spacing={1} alignItems="center">
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              Action
            </Typography>
            <Tooltip
              title={
                <Stack>
                  <Box className={classes.tooltipLine}>
                    <Truck size={22} color="#E77A50" />
                    <Typography variant="body1" color={"#585858"}>
                      Mark deliver
                    </Typography>
                  </Box>
                  <Box className={classes.tooltipLine}>
                    <CurrencyInr size={22} color="#E77A50" />
                    <Typography variant="body1" color={"#585858"}>
                      Accept Payment
                    </Typography>
                  </Box>
                  <Box className={classes.tooltipLine}>
                    <CheckFat size={22} color="#E77A50" />
                    <Typography variant="body1" color={"#585858"}>
                      Mark ready
                    </Typography>
                  </Box>
                  <Box className={classes.tooltipLine}>
                    <ArrowCounterClockwise size={22} color="#E77A50" />
                    <Typography variant="body1" color={"#585858"}>
                      Return
                    </Typography>
                  </Box>
                  <Box className={classes.tooltipLine}>
                    <QrCode size={22} color="#E77A50" />
                    <Typography variant="body1" color={"#585858"}>
                      Print QR
                    </Typography>
                  </Box>
                  <Box className={classes.tooltipLine}>
                    <NotePencil size={22} color="#E77A50" />
                    <Typography variant="body1" color={"#585858"}>
                      Edit
                    </Typography>
                  </Box>
                  <Box className={classes.tooltipLine}>
                    <XCircle size={22} color="#E77A50" />
                    <Typography variant="body1" color={"#585858"}>
                      Cancel
                    </Typography>
                  </Box>
                  <Box className={classes.tooltipLine}>
                    <Eye size={22} color="#E77A50" />
                    <Typography variant="body1" color={"#585858"}>
                      View Invoice
                    </Typography>
                  </Box>
                </Stack>
              }
              placement="left"
              arrow
              componentsProps={{
                tooltip: {
                  sx: {
                    backgroundColor: "#ffffff",
                    border: "1px solid #c2bebeff",
                    padding: "1rem 1rem 0.5rem 1rem",
                    "& .MuiTooltip-arrow": {
                      color: "#0b0b0bff"
                      // border: "1px solid #c2bebeff"
                    }
                  }
                }
              }}
            >
              <Info size={20} />
            </Tooltip>
          </Stack>
        ),
        width: "150px"
      },
      {
        formatter: (row: OrderPrototype): React.ReactElement => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                fontFamily: `${globalFonts.poppins} !important`
              }}
              marginLeft="0px !important"
            >
              {row?.garmentStatus}
            </Typography>
          </Stack>
        ),
        name: "Garment Status",
        width: "300px"
      },
      {
        formatter: (row: OrderPrototype): React.ReactElement => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                fontFamily: `${globalFonts.poppins} !important`
              }}
              marginLeft="0px !important"
            >
              ₹{Math.round(row?.totalNetAmount)}
            </Typography>
          </Stack>
        ),
        name: "Order Amount",
        key: OrderSortField.TOTAL,
        width: "170px"
      },
      {
        formatter: (row: OrderPrototype): React.ReactElement => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                fontFamily: `${globalFonts.poppins} !important`
              }}
              marginLeft="0px !important"
            >
              ₹{Math.round(row.totalBalance.amount)}
            </Typography>
          </Stack>
        ),
        name: "Order Balance Amount",
        key: OrderSortField.TOTAL_NET_AMOUNT,
        width: "250px"
      },
      {
        formatter: (row: OrderPrototype): React.ReactElement => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Typography
              variant="body2"
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                fontFamily: `${globalFonts.poppins} !important`
              }}
              marginLeft="0px !important"
            >
              {/* {row?.barcode} */}
              {"123456789"}
            </Typography>
          </Stack>
        ),
        name: "Barcode",
        // key: "barcode",
        width: "150px"
      },
      {
        formatter: (row: OrderPrototype): React.ReactElement => (
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            {/* {row?.barcode} */}
            <Typography
              variant="body2"
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                fontFamily: `${globalFonts.poppins} !important`
              }}
              marginLeft="0px !important"
            >
              {row?.returnedGarments?.edges[0]?.node?.reason &&
                row?.returnedGarments?.edges[0]?.node?.reason}
            </Typography>
          </Stack>
        ),
        name: "Return Reason",
        // key: "barcode",
        width: "180px"
      }

      // {
      //   formatter: (row: OrderPrototype): React.ReactElement => {
      //     const statusColors: Record<string, string> = {
      //       "In-Process": "#CC8725",
      //       Ready: "#2782C9",
      //       "At-Workshop": "#B93A1E",
      //       Delivered: "#23C15B",
      //       Returned: "#000000"
      //     };

      //     return (
      //       <Stack direction="column" spacing={2} sx={{ alignItems: "center" }}>
      //         <ButtonMui
      //           buttonType="secondary"
      //           sx={{
      //             fontWeight: 500,
      //             height: "fit-content",
      //             border: `1px solid ${statusColors[row?.status] ||
      //               "#CCCCCC"} !important`,
      //             background: "transparent !important",
      //             color: statusColors[row?.status] || "#000000"
      //           }}
      //         >
      //           {row?.status}
      //         </ButtonMui>
      //         <Typography
      //           sx={{
      //             fontSize: "12px",
      //             color:
      //               row?.subStatus?.toLowerCase() === "payment accepted"
      //                 ? "#0EBC93"
      //                 : row?.subStatus?.toLowerCase() === "payment pending"
      //                 ? "#FF0000"
      //                 : "inherit"
      //           }}
      //         >
      //           {row?.subStatus}
      //         </Typography>
      //       </Stack>
      //     );
      //   },
      //   name: "Order Status",
      //   key: "status",
      //   width: "200px"
      // }
    ];

    const expandedSubColumns = [
      {
        formatter: (
          garment: OrderPrototype["garments"][0],
          row
        ): React.ReactElement => (
          <Typography variant="body2" sx={{ fontSize: "14px" }}>
            {garment?.productName}
          </Typography>
        ),
        name: "Garment Name",
        key: "garmentName"
      },
      {
        formatter: (
          garment: OrderPrototype["garments"][0]
        ): React.ReactElement => (
          <Typography variant="body2" sx={{ fontSize: "14px" }}>
            {/* {garment?.barcode} */}
            {"TS-1234567"}
          </Typography>
        ),
        name: "Barcode"
        // key: "barcode"
      },
      {
        formatter: (
          garment: OrderPrototype["garments"][0],
          row
        ): React.ReactElement => (
          <Typography variant="body2" sx={{ fontSize: "14px" }}>
            {(moment(garment?.deliveryDate).isValid() &&
              moment(garment?.deliveryDate).format("YYYY-MM-DD")) ||
              "NA"}
          </Typography>
        ),
        name: "Due date",
        key: "dueDate"
      },
      {
        formatter: (
          garment: OrderPrototype["garments"][0],
          row
        ): React.ReactElement => (
          <Typography variant="body2" sx={{ fontSize: "14px" }}>
            {garment?.statusDisplay || "NA"}
          </Typography>
        ),
        name: "Status",
        key: "status"
      },
      {
        formatter: (
          garment: OrderPrototype["garments"][0],
          row
        ): React.ReactElement => (
          <Typography variant="body2" sx={{ fontSize: "14px" }}>
            {(moment(row?.pickup?.slot?.date).isValid() &&
              moment(row?.pickup?.slot?.date).format("DD-MM-YYYY")) ||
              "NA"}
          </Typography>
        ),
        name: "Pickup Date",
        key: "pickupDate"
      },
      {
        formatter: (
          garment: OrderPrototype["garments"][0],
          row
        ): React.ReactElement => (
          <Typography variant="body2" sx={{ fontSize: "14px" }}>
            {(moment(garment?.readyOn).isValid() &&
              moment(garment?.readyOn).format("DD-MM-YYYY")) ||
              "NA"}
          </Typography>
        ),
        name: "Ready On",
        key: "readyOn"
      },
      {
        formatter: (
          garment: OrderPrototype["garments"][0]
        ): React.ReactElement => (
          <Typography variant="body2" sx={{ fontSize: "14px" }}>
            {garment?.quantity}
          </Typography>
        ),
        name: "Garment Count",
        key: "garcountCount"
      },

      // {
      //   formatter: (garment: OrderPrototype): React.ReactElement => (
      //     <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
      //       <Typography
      //         variant="body2"
      //         sx={{ fontSize: "14px", fontWeight: 600 }}
      //         marginLeft="0px !important"
      //       >
      //         {garment?.returnedGarments?.edges[0]?.node?.reason
      //           ? garment?.returnedGarments?.edges[0]?.node?.reason
      //           : "Not Available"}
      //       </Typography>
      //     </Stack>
      //   ),
      //   name: "Reason of Return",
      //   key: "reasonOfReturn",
      //   width: "200px"
      // },
      {
        formatter: (
          garment: OrderPrototype["garments"][0],
          row: OrderPrototype
        ): React.ReactElement => (
          <Stack direction="row" spacing={2}>
            {garment?.actions?.includes(OrderLineAction.RETURN) && (
              <Tooltip title="return">
                <ArrowUUpLeft
                  size={20}
                  color="black"
                  style={{ cursor: "pointer" }}
                  onClick={() => handleReturnDialogOpen(garment)}
                />
              </Tooltip>
            )}
            {garment?.actions?.includes(OrderLineAction.GENERATE_QR_TAG) && (
              <Tooltip title="Generate Qr">
                <QrCode
                  size={20}
                  color="black"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    setQrDialogOpen(true);
                    setSelectedRow({ garment, parentOrder: row });
                  }}
                />
              </Tooltip>
            )}
            {garment?.actions?.includes(OrderLineAction.MARK_AS_READY) && (
              <Tooltip title="mark as complete">
                <Check
                  style={{ cursor: "pointer" }}
                  size={20}
                  onClick={async () => {
                    setMarkLoading(true);
                    setMarkedDialogOpen(true);
                    try {
                      await bulkOrderLineStatusUpdate({
                        variables: {
                          reason: "Marked as complete",
                          ids: [garment.id],
                          status: OrderLineStatusEnum.READY
                        }
                      });
                    } finally {
                      setMarkLoading(false);
                    }
                  }}
                />
              </Tooltip>
            )}
          </Stack>
        ),
        name: "Actions",
        width: "200px"
      }
    ];

    const CustomSortIcon = ({ order, orderBy, columnId }) => {
      const isActive = orderBy === columnId;
      return (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginLeft: "1rem",
            lineHeight: 0
          }}
        >
          <CaretUp
            size={15}
            weight="fill"
            color={
              isActive ? (order === "DESC" ? "#737373" : "#B0B0B0") : "#B0B0B0"
            } // Up arrow active on ASC
            style={{ display: "block", marginBottom: "-4px" }}
          />
          <CaretDown
            size={15}
            weight="fill"
            color={
              isActive ? (order === "ASC" ? "#737373" : "#B0B0B0") : "#B0B0B0"
            } // Up arrow active on ASC
            style={{ display: "block", marginTop: "-4px" }}
          />
        </div>
      );
    };

    // React.useEffect(() => {
    //   selectOrders(new Set(selected));
    // }, [selected]);
    return (
      <>
        {/* {customerLoading && <TableSkeleton rows={10} columns={8}></TableSkeleton>} */}
        {selected.length > 0 && (
          <Toolbar
            sx={{
              borderTopRightRadius: "22px",
              borderTopLeftRadius: "22px",
              pl: { sm: 2 },
              pr: { xs: 1, sm: 1 }
              // ...(selected.length > 0 && {
              //   bgcolor: theme =>
              //     alpha(
              //       theme.palette.primary.main,
              //       theme.palette.action.activatedOpacity
              //     )
              // })
            }}
          >
            <Typography
              sx={{ flex: "1 1 100%" }}
              color="inherit"
              variant="subtitle1"
              component="div"
            >
              {selected.length} selected
            </Typography>
          </Toolbar>
        )}

        <TableContainer
          sx={{
            borderRadius: "22px",
            backgroundColor: "rgba(220, 223, 228, 0.2) !important",
            overflowX: "auto",
            overflowY: "hidden",
            "&::-webkit-scrollbar": {
              width: "8px",
              height: "8px"
            },
            "&::-webkit-scrollbar-track": {
              background: "#f1f1f1",
              borderRadius: "8px"
            },
            "&::-webkit-scrollbar-thumb": {
              background: "#888",
              borderRadius: "8px"
            },
            "&::-webkit-scrollbar-thumb:hover": {
              background: "#555"
            },
            // Firefox Support
            scrollbarWidth: "thin", // For Firefox
            scrollbarColor: "#E77A50 #f1f1f1" // Thumb color | Track color
          }}
        >
          {customerLoading ? (
            <Box className={classes.container}>
              <TableSkeleton columns={10} rows={rowsPerPage} />
            </Box>
          ) : visibleRows.length === 0 ? (
            <NoResultsFoundBox onRetry={orderListRefetch} />
          ) : (
            <>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell padding="checkbox">
                      <Checkbox
                        color="primary"
                        checked={
                          rows.length > 0 && selected.length === rows.length
                        }
                        onChange={handleSelectAllClick}
                        sx={{
                          "&.Mui-checked": {
                            color: "#e77a50"
                          }
                        }}
                      />
                    </TableCell>
                    {columns?.map(column => (
                      <TableCell
                        key={column.name}
                        sortDirection={orderBy === column.key ? order : false}
                        align="left"
                        sx={{
                          border: "1px solid #DCDFE4",
                          fontSize: "14px !important",
                          fontWeight: "600 !important",
                          minWidth: column.width
                        }}
                      >
                        {column.key ? (
                          <TableSortLabel
                            active={orderBy === column.key}
                            direction={(orderBy === column.key
                              ? order
                              : "ASC"
                            ).toLowerCase()}
                            onClick={() =>
                              column.key ? handleRequestSort(column.key) : null
                            }
                            IconComponent={() => (
                              <CustomSortIcon
                                orderBy={orderBy}
                                columnId={column.key}
                                order={order}
                              />
                            )}
                            hideSortIcon={false}
                            sx={{
                              color: "#667085",
                              "& .MuiTableSortLabel-icon": {
                                opacity: 1, // Always show the icon
                                color: "#667085" // Default icon color (optional)
                              },
                              "&.Mui-active .MuiTableSortLabel-icon": {
                                color: "#000000" // Active sort icon color
                              }
                            }}
                          >
                            {column.name}
                          </TableSortLabel>
                        ) : (
                          <Typography
                            sx={{
                              color: "#667085",
                              fontSize: "14px !important",
                              fontWeight: "600 !important"
                            }}
                          >
                            {column.name}
                          </Typography>
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {visibleRows?.map((row, index) => {
                    const isRowSelected = isSelected(row);
                    const rowKey = `${row?.number}-${row?.barcode}`;
                    const isEvenRow = index % 2 === 0;
                    return (
                      <React.Fragment>
                        <TableRow
                          hover
                          role="checkbox"
                          className={isSelected(row) ? classes.selectedRow : ""}
                          aria-checked={isRowSelected}
                          tabIndex={-1}
                          selected={isRowSelected}
                          sx={{
                            backgroundColor: isEvenRow ? "#FEF7ED" : "white",
                            "&:hover": {
                              backgroundColor: `${
                                isEvenRow ? "#faefcf" : "#E8E8E8"
                              } !important`
                            }
                          }}
                        >
                          <TableCell
                            padding="checkbox"
                            sx={{
                              border: "1px solid #DCDFE4",
                              borderLeft: "none"
                            }}
                          >
                            <Checkbox
                              color="primary"
                              checked={isRowSelected}
                              sx={{
                                "&.Mui-checked": {
                                  color: "#e77a50"
                                }
                              }}
                              onClick={event => handleClick(event, row)}
                            />
                          </TableCell>
                          {columns?.map(column => (
                            <TableCell
                              key={column.key}
                              sx={{ border: "1px solid #DCDFE4" }}
                            >
                              {column.formatter(row)}
                            </TableCell>
                          ))}
                        </TableRow>
                        {/* {expandedRows.has(rowKey) && (
                        <TableRow sx={{ bgcolor: "rgba(220, 223, 228, 0.2)" }}>
                          <TableCell colSpan={columns.length + 1}>
                            <Collapse
                              in={expandedRows.has(rowKey)}
                              timeout="auto"
                              unmountOnExit
                            >
                              <Table size="small">
                                <TableHead>
                                  <TableRow>
                                    <TableCell></TableCell>
                                    {expandedSubColumns.map(subColumn => (
                                      <TableCell
                                        key={subColumn.key}
                                        sx={{
                                          fontSize: "14px !important",
                                          fontWeight: "600 !important",
                                          color: "#008080"
                                        }}
                                      >
                                        {subColumn.name}
                                      </TableCell>
                                    ))}
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {row?.lines?.map((garment, index) => {
                                    const isLineSelect = isLineSelected(
                                      row.id,
                                      garment?.id
                                    );
                                    return (
                                      <TableRow key={garment?.id}>
                                        <TableCell
                                          padding="checkbox"
                                          sx={{
                                            border: "1px solid #DCDFE4",
                                            borderLeft: "none"
                                          }}
                                        >
                                          <Checkbox
                                            checked={isLineSelect}
                                            color="primary"
                                            onClick={event =>
                                              handleLineClick(
                                                event,
                                                row?.id,
                                                garment.id,
                                                garment?.status
                                              )
                                            }
                                          />
                                        </TableCell>
                                        {expandedSubColumns?.map(subColumn => (
                                          <TableCell key={subColumn.key}>
                                            {subColumn.formatter(garment, row)}
                                          </TableCell>
                                        ))}
                                      </TableRow>
                                    );
                                  })}
                                </TableBody>
                              </Table>
                            </Collapse>
                          </TableCell>
                        </TableRow>
                      )} */}
                      </React.Fragment>
                    );
                  })}
                </TableBody>
              </Table>
              <TablePagination
                rowsPerPageOptions={[10, 25, 50]}
                component="div"
                count={totalCount}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
              />
            </>
          )}
        </TableContainer>
        <OrderQrTicketDialog
          selectedRow={selectedRow}
          open={qrDialogOpen}
          handleClose={handleClose}
          parentOrderData={{
            number: selectedRow?.parentOrder?.number,
            user: selectedRow?.parentOrder?.user,
            service: selectedRow?.parentOrder?.service,
            created: selectedRow?.parentOrder?.created,
            deliveryDate: selectedRow?.parentOrder?.deliveryDate
          }}
        />
        <OrderWorkshopSummaryDialog
          open={workshopSummaryDialog}
          handleClose={handleClose}
        />
        <OrderPdfViewer
          pdfViewerModalVisibility={!!billViewRawInvoice}
          handleClosePdfViewerModal={handleClose}
          rawHtml={billViewRawInvoice}
        />
        {/* <OrderBillViewDialog
          open={billViewRawInvoice}
          handleClose={handleClose}
        /> */}
        <OrderManagementActions
          openDialog={openNewDialog}
          setOpenDialog={setOpenNewDialog}
          handleClose={handleDialogClose}
        />

        <OrderReturnOrderDialog
          open={returnDialogOpen}
          close={handleClose}
          orderLines={[
            {
              orderId: null,
              orderStatus: null,
              lineIds: [{ id: returnItem, status: null }]
            }
          ]}
          bulkOrderLineStatusUpdate={bulkOrderLineStatusUpdate}
        />
        <OrderInvalidActionDialog
          handleClose={handleClose}
          open={isInvalidActionDialogOpen}
          status={selected.map(item => item.status).join(",")}
        />
        <OrderMarkAsCompleteDialog
          open={markedDialogOpen}
          handleClose={handleClose}
          loading={markLoading}
        />
        {/* <OrderAcceptPaymentDialog
          open={paymentDialogOpen}
          handleClose={handleClose}
        /> */}
        <OrderCancelOrderDialog
          open={cancelDialogOpen}
          handleClose={handleClose}
          orders={cancelItem}
          orderCancel={orderCancel}
        />
        <OrderEditOrderDialog open={editDialogOpen} handleClose={handleClose} />
        <OrderLogDialog open={orderLogDialogOpen} handleClose={handleClose} />
      </>
    );
  }
);

export default OrderTable;
