import BarCode from "@assets/images/Barcode.svg";
import { makeStyles } from "@material-ui/core";
import { useTheme } from "@material-ui/core/styles";
import { Box, Grid, Typography } from "@mui/material";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { MinusCircle, PlusCircle } from "@phosphor-icons/react";
import { ArrowDownLeft } from "@phosphor-icons/react/dist/ssr/ArrowDownLeft";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { useAuth } from "@saleor/auth/AuthProvider";
import ButtonMui from "@saleor/components/ButtonMui";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import SearchBarMui from "@saleor/components/SearchBarMui";
import SelectStore from "@saleor/components/SelectStore";
import { useServices } from "@saleor/containers/CheckoutState/queries";
import useNotifier from "@saleor/hooks/useNotifier";
import useUser from "@saleor/hooks/useUser.ts";
import { isUserAdmin } from "@saleor/misc";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import {
  OrderLineStatusEnum,
  OrderStatusFilter
} from "@saleor/types/globalTypes";
import {
  OrderDirection,
  ServiceOrderField,
  ServiceTypeFilterEnum
} from "@saleor/types/globalTypes";
import { debounce, filter } from "lodash";
import { DateRange } from "materialui-daterange-picker";
import moment from "moment-timezone";
import { parse as parseQs } from "qs";
import React, { ReactNode, useEffect, useMemo, useState } from "react";
import {
  useOrderBulkStatusUpdate,
  useOrderLineBulkStatusUpdate
} from "../mutations";
import { useOrdersList } from "../queries";
import OrderInvalidActionDialog from "./OrderInvalidActionDialog";
import OrderManagementBulkActionDialog from "./OrderManagementBulkActionDialog";
import OrderManagementTable from "./OrderManagementTable";
import OrderReturnOrderDialog from "./OrderReturnOrderDialog";
import { useParams } from "react-router";
import { OrderGarmentDetail } from "./OrderGarmentDetail";
import OrderManagementActions from "./OrderManagementActions";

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
    },
    dateInput: {
      position: "absolute",
      bottom: 0,
      left: 0,
      width: 0,
      height: 0,
      border: "none",
      // display:"none",
      "&:focus": {
        border: "none"
      },
      "&::-webkit-inner-spin-button": {
        display: "none",
        "-webkit-appearance": "none"
      },
      "&::-webkit-calendar-picker-indicator": {
        display: "none",
        "-webkit-appearance": "none"
      },
      "&[type='date']": {
        accentColor: "black" // Changes highlight color
      }
    },
    dateLabel: {
      fontWeight: 700,
      "& span": {
        fontWeight: 400
      }
    }
  }),
  { name: "OrderManagementTableContainer" }
);

interface OpenDialogProps {
  enable: boolean;
  title: string | null;
  message: string | null | ReactNode;
  dialog: string | null;
  submit: () => void;
  closeDialog: () => void;
  props: Record<string, any>; // allows any object with string keys
}

const screens = {
  "due-deliveries-till-date": "Due Deliveries till Date",
  "not-ready-garments": "Not Ready Garments"
};

const OrderManagementTableContainer = () => {
  const classes = useStyles();
  const orderTable = React.useRef();
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(0);
  const [ordersSelected, setOrdersSelected] = useState<[]>([]);
  const [open, setOpen] = React.useState(false);
  const [toggleOption, setToggleOption] = useState("COCO");
  const [selectedDate, setSelectedDate] = useState("");
  const [invalidActionStatus, setInvalidActionStatus] = React.useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const { user } = useAuth();
  const isAdmin = isUserAdmin(user);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState({
    direction: "DESC",
    field: "CREATION_DATE"
  });
  const { store } = useUser();
  const { id: orderId } = useParams();
  const storeId = store?.id;
  const [returnDialog, setReturnDialog] = useState(false);
  const qs = parseQs(location.search.substr(1));
  // const QuerystatusFitler = extractValidEnumValues(
  //   qs?.status?.split(",") || []
  // );

  // function extractValidEnumValues(input: string[]): OrderStatusFilter[] {
  //   const enumValues = Object.values(OrderStatusFilter);
  //   return input.filter(value =>
  //     enumValues.includes(value as OrderStatusFilter)
  //   ) as OrderStatusFilter[];
  // }

  const [openDialog, setOpenDialog] = React.useState({
    enable: false,
    dialog: "",
    submit: () => {},
    closeDialog: () => {},
    message: null as string | null,
    props: {},
    mutation: null,
    mutationResult: null
  });

  const handleToggleChange = (event, newValue) => {
    if (newValue !== null) {
      setOrdersSelected([]);
      setToggleOption(newValue);
    }
  };

  const notify = useNotifier();
  const [
    isInvalidActionDialogOpen,
    setIsInvalidActionDialogOpen
  ] = React.useState(false);
  const inputDateRef = React.useRef<HTMLInputElement>(null);
  const isMultiOrderPage = true;
  const handleClose = () => {
    setIsInvalidActionDialogOpen(false);
  };
  const dateSelected =
    filterData?.dueDate?.startDate && filterData?.dueDate?.endDate;
  const [filterData, setFilterData] = React.useState({
    orderStatus: null,
    dueDate: null,
    service: null
  });

  const handleDateChange = (range: DateRange) => {
    setFilterData(prev => ({
      ...prev,
      dueDate: range
    }));
  };

  // const tabs = [{ count: rows.length, value: "", label: "All" }];
  const toggle = () => setOpen(!open);
  const theme = useTheme();

  const [
    bulkOrderLineStatusUpdate,
    bulkOrderLineStatusUpdateResult
  ] = useOrderLineBulkStatusUpdate({
    onCompleted: result => {
      const error = result?.orderLineBulkStatusUpdate?.orderErrors;
      if (error?.length > 0) {
        notify({
          status: "error",
          text: error[0]?.message,
          defaultMessage: "Error updating order status"
        });
      } else {
        notify({
          status: "success",
          text: "Order status updated successfully",
          defaultMessage: "Order status updated successfully"
        });
        setOrdersSelected([]);
        orderListRefetch();
      }
      setPage(0);
    },

    onError: error => {
      console.error("mk ready erroor", error);
      notify({
        status: "error",
        text: error.message,
        defaultMessage: "Error updating order status"
      });
    }
  });

  useEffect(() => {
    setOrdersSelected([]);
  }, [orderId]);

  const [
    bulkOrderStatusUpdate,
    bulkOrderStatusUpdateResult
  ] = useOrderBulkStatusUpdate({
    onCompleted: result => {
      const error = result?.orderBulkStatusUpdate?.orderErrors;
      if (error?.length > 0) {
        notify({
          status: "error",
          text: error[0]?.message,
          defaultMessage: "Error updating order status"
        });
      } else {
        notify({
          status: "success",
          text: "Order status updated successfully",
          defaultMessage: "Order status updated successfully"
        });
      }
    },

    onError: error => {
      notify({
        status: "error",
        text: error.message,
        defaultMessage: "Error updating order status"
      });
    }
  });

  const {
    data,
    loading: customerLoading,
    loadMore: orderListLoadMore,
    refetch: orderListRefetch
  } = useOrdersList({
    displayLoader: true,
    variables: {
      first: rowsPerPage,
      filter: {
        search: searchQuery,
        ...(storeId ? { store: [storeId] } : {}),
        // ...(QuerystatusFitler.length
        //   ? {
        //       status: QuerystatusFitler,
        //       ...(!filterData?.dueDate
        //         ? {
        //             deliveryDate: {
        //               gte: moment().format("YYYY-MM-DD"),
        //               lte: moment()
        //                 .add(1, "day")
        //                 .format("YYYY-MM-DD")
        //             }
        //           }
        //         : {})
        //     }
        //   : {}),
        ...(filterData?.dueDate &&
        filterData?.dueDate.startDate &&
        filterData?.dueDate.endDate
          ? {
              deliveryDate: {
                gte: moment(filterData?.dueDate.startDate).format("YYYY-MM-DD"),
                lte: moment(filterData?.dueDate.endDate).format("YYYY-MM-DD")
              }
            }
          : {}),
        ...(filterData?.service ? { service: filterData?.service } : {}),
        ...(filterData?.orderStatus
          ? { status: [filterData?.orderStatus] }
          : {}),
        ...(qs.screen === "due-deliveries-till-date"
          ? {
              deliveryDate: {
                lte: moment().format("YYYY-MM-DD")
              },
              status: [
                OrderStatusFilter.PARTIALLY_DELIVERED,
                OrderStatusFilter.IN_PROCESS,
                OrderStatusFilter.PARTIALLY_READY,
                OrderStatusFilter.READY,
                OrderStatusFilter.AT_WORKSHOP
              ]
            }
          : {}),
        ...(qs.screen === "not-ready-garments"
          ? {
              deliveryDate: {
                gte: moment().format("YYYY-MM-DD"),
                lte: moment()
                  .add(1, "day")
                  .format("YYYY-MM-DD")
              },
              status: [
                OrderStatusFilter.IN_PROCESS,
                OrderStatusFilter.AT_WORKSHOP,
                OrderStatusFilter.PARTIALLY_READY
              ]
            }
          : {}),
        ...(qs?.customer ? { user: qs?.customer } : {})
      },
      sortBy
    }
  });

  const { data: serviceData, loading: serviceLoading, error } = useServices({
    displayLoader: true,
    variables: {
      first: 100,
      filter: {
        serviceType: [ServiceTypeFilterEnum.PRIMARY]
      },
      sortBy: {
        field: ServiceOrderField.ORDER,
        direction: OrderDirection.ASC
      }
    },
    onError: error => {
      console.error("Error fetching services", error);
    }
  });

  const pagination = data?.orders?.pageInfo || {};
  const totalCount = data?.orders?.totalCount || 0;

  const orderRows =
    data?.orders?.edges?.map(order => {
      const node = order?.node;
      const number = node?.number;

      const obj = JSON.parse(order?.node?.garmentStatus);
      // Desired keys in specific order

      const result = Object.entries(obj)
        .map(([key, value]) => `${key}:${value}`)
        .join(", ");

      return { ...node, number: "ORD-" + number, garmentStatus: result };
    }) || [];

  const [listData, setListData] = React.useState([]);

  // const handleChangePage = (event: unknown, newPage: number) => {
  //   setPage(newPage);
  // };

  // const handleChangeRowsPerPage = (
  //   event: React.ChangeEvent<HTMLInputElement>
  // ) => {
  //   setRowsPerPage(parseInt(event.target.value, 10));
  //   setPage(0);
  // };

  // const visibleRows = React.useMemo(
  //   () =>
  //     [...orderRows].slice(
  //       page * rowsPerPage,
  //       page * rowsPerPage + rowsPerPage
  //     ),
  //   [page, rowsPerPage]
  // );

  const serviceItems = useMemo(() => {
    if (serviceLoading) {
      return [{ key: "All", value: "null" }];
    }
    return serviceData?.serviceUnits?.edges
      ?.map(edge => {
        if (edge.node.children.edges.length) return;
        return {
          key: edge.node.name || "Unknown",
          value: edge.node.id || ""
        };
      })
      .filter(Boolean);
  }, [serviceLoading, serviceData]);

  const handleServiceFilterApply = id => {
    if (id === "All") {
      setFilterData(prev => ({ ...prev, service: {} }));
    } else {
      setFilterData(prev => ({ ...prev, service: id }));
    }
  };

  const handleOrderStatusFilterApply = value => {
    if (value === "All") {
      setFilterData(prev => ({ ...prev, orderStatus: {} }));
    } else {
      setFilterData(prev => ({ ...prev, orderStatus: value }));
    }
  };

  const isDisabled = {
    sendToWorkshop:
      ordersSelected.length === 0 ||
      !ordersSelected.every(order => order.status === "In-Process"),
    receivedFromWorkshop:
      ordersSelected.length === 0 ||
      !ordersSelected.every(order => order.status === "At Workshop"),
    markAsDelivered:
      ordersSelected.length === 0 ||
      !ordersSelected.every(order => order.status === "Ready")
  };

  const handleBulkDialogClose = () => {
    setOpenDialog({
      enable: false,
      dialog: "",
      submit: () => {},
      closeDialog: () => {},
      message: null,
      allLineIds: [],
      orderStatus: ""
    });
  };

  const handleLineCheckBoxClick = (
    event: React.MouseEvent,
    parentId: any,
    lineId: any,
    lineStatus: any
  ) => {
    event.stopPropagation();

    const newSelected = [...ordersSelected];
    const parentIdx = newSelected.findIndex(item => item.orderId === parentId);
    const index = newSelected[parentIdx]?.lineIds?.findIndex(
      line => line.id === lineId
    );
    if (index > -1) {
      newSelected[parentIdx]?.lineIds?.splice(index, 1);
      if (newSelected[parentIdx]?.lineIds?.length === 0) {
        newSelected.splice(parentIdx, 1);
      }
    } else {
      if (!newSelected[parentIdx]) {
        newSelected.push({
          orderId: parentId,
          lineIds: [{ id: lineId, status: lineStatus }]
        });
      }
      newSelected[parentIdx]?.lineIds?.push({
        id: lineId,
        status: lineStatus
      });
    }
    setOrdersSelected(newSelected);
  };

  function toTitleCase(str: string): string {
    return str
      .replace(/_/g, " ") // replace underscores with spaces
      .toLowerCase()
      .replace(/\b\w/g, char => char.toUpperCase()); // capitalize each word
  }

  const menuContent = [
    { key: "All", value: null },
    ...Object.entries(OrderStatusFilter)
      .map(([key, value]) => {
        if (key === OrderStatusFilter.DELIVERED) {
          return;
        }
        return {
          key: toTitleCase(key),
          value
        };
      })
      .filter(Boolean)
  ];

  const handleButtonClick = e => {
    e.preventDefault();
    const target = e.target.closest("button");
    if (target) {
      const action = target.getAttribute("data-action");
      const updatedListData = [...listData];
      updatedListData.forEach(el => {
        ordersSelected.forEach(order => {
          switch (action) {
            case "sendToWorkshop":
              if (order.number.toLowerCase() === el.number.toLowerCase()) {
                el.status = "At Workshop";
              }
              setListData(updatedListData);
              break;
            case "receivedFromWorkshop":
              if (order.number.toLowerCase() === el.number.toLowerCase()) {
                el.status = "Ready";
              }
              setListData(updatedListData);
              break;
            case "markAsDelivered":
              if (order.number.toLowerCase() === el.number.toLowerCase()) {
                el.status = "Delivered";
              }
              setListData(updatedListData);
              break;
            default:
              console.error("Unknown action");
              break;
          }
        });
      });
      if (orderTable.current) {
        orderTable.current.deSelectAll();
        setOrdersSelected([]);
      }
    } else {
      const gridKey = e.target.id;

      if (!gridKey) {
        return;
      }
      switch (gridKey) {
        case "sendToWorkshopGrid":
          setInvalidActionStatus("In-Process");
          break;
        case "receivedFromWorkshopGrid":
          setInvalidActionStatus("At Workshop");
          break;
        case "markAsDeliveredGrid":
          setInvalidActionStatus("Ready");
          break;
        default:
          alert("Unknown action or invalid click.");
          break;
      }
      setIsInvalidActionDialogOpen(true);
    }
  };

  const handleStatusUpdate = event => {
    const action = event.target.getAttribute("data-action");
    let orderStatus;
    const allLineIds = ordersSelected.flatMap(row =>
      row.lineIds.map(line => line.id)
    );

    const allStatuses = ordersSelected.flatMap(row => {
      const d = row.lineIds.map(line => line.status);
      return d;
    });
    const allSameStatus = allStatuses.every(
      status => status === allStatuses[0]
    );
    const firstStatus = allStatuses[0];
    let okStatus = false;

    switch (action) {
      case "markAsReady": {
        orderStatus = OrderLineStatusEnum.READY;
        if (firstStatus === OrderLineStatusEnum.IN_PROCESS) {
          okStatus = true;
        }
        if (allSameStatus && okStatus) {
          setOpenDialog({
            enable: true,
            dialog: "markAsReady",
            closeDialog: handleBulkDialogClose,
            message: "Are you sure you want to change status to Ready",
            allLineIds,
            orderStatus
          });
        }
        break;
      }
      case "sendToWorkshop": {
        orderStatus = OrderLineStatusEnum.AT_WORKSHOP;
        if (firstStatus === OrderLineStatusEnum.IN_PROCESS) {
          okStatus = true;
        }

        if (allSameStatus && okStatus) {
          setOpenDialog({
            enable: true,
            dialog: "sendToWorkshop",
            closeDialog: handleBulkDialogClose,
            message: "Are you sure you want to change status to At workshop",
            allLineIds,
            orderStatus
          });
        }
        break;
      }
      case "receivedFromWorkshopReady": {
        orderStatus = OrderLineStatusEnum.READY;
        if (firstStatus === OrderLineStatusEnum.AT_WORKSHOP) {
          okStatus = true;
        }

        if (allSameStatus && okStatus) {
          setOpenDialog({
            enable: true,
            dialog: "receivedFromWorkshopReady",
            closeDialog: handleBulkDialogClose,
            message: "Are you sure you want to change status to Ready",
            allLineIds,
            orderStatus
          });
        }
        break;
      }
      case "receivedFromWorkshopUnrocessed": {
        if (firstStatus === OrderLineStatusEnum.AT_WORKSHOP) {
          okStatus = true;
        }
        if (okStatus) {
          setReturnDialog(true);
        }
        break;
      }
    }
    if (!allSameStatus || !okStatus) {
      setIsInvalidActionDialogOpen(true);
    }
  };

  const debounceSearchHandler = React.useCallback(
    debounce((search: string) => {
      setSearchQuery(search);
    }, 300),
    []
  );

  return (
    <>
      {!qs.screen && (
        <>
          <Grid
            container
            alignItems="center"
            sx={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 2,
              flexWrap: "wrap"
            }}
          >
            {/* Search Bar - Full width for tablet and smaller */}
            <Grid item xs={12} md={12} lg={5}>
              <SearchBarMui
                placeholder="Search orders by order no. or customer name"
                onChange={e => {
                  debounceSearchHandler(e.target.value);
                }}
                sx={{
                  width: "100%",
                  flexGrow: 1
                }}
              />
            </Grid>

            {/* Buttons Container - Full width for tablets & below, auto for large screens */}
            <Grid item xs={12} md={12} lg="auto">
              <Grid
                container
                sx={{
                  justifyContent: {
                    xs: "center",
                    sm: "flex-start",
                    md: "flex-start",
                    lg: "flex-end"
                  },
                  flexDirection: "row",
                  flexWrap: "wrap",
                  marginTop: { xs: "1.5rem", md: "0.8rem" },
                  gap: 1.5
                }}
              >
                {/* Due Date Button */}

                {/* <ButtonMui
                buttonType="secondary"
                className={classes.filterButton}
                onClick={() => {
                  inputDateRef.current.showPicker();
                }}
                sx={{
                  fontSize: "15.5px",
                  height: "40px",
                  minWidth: "100px"
                }}
              >
                {selectedDate ? (
                  <>
                    <MinusCircle size={22} style={{ marginRight: "8px" }} /> Due
                    Date:
                    <Typography
                      sx={{
                        fontSize: "15.56px",
                        color: "rgba(168, 200, 32, 1)",
                        marginLeft: "4px"
                      }}
                      variant="body1"
                    >
                      {moment(selectedDate).format("DD MMM YYYY")}
                    </Typography>
                  </>
                ) : (
                  <>
                    <PlusCircle size={22} style={{ marginRight: "8px" }} /> Due
                    Date
                  </>
                )}
              </ButtonMui> */}

                {/* Order Status Filter */}
                <Box className={classes.filterButtonContainer}>
                  <FilterSelectButton
                    filterKey={"orderStatus"}
                    label={"Order Status"}
                    menuItems={menuContent}
                    setFilterObject={setFilterData}
                    handleApply={handleOrderStatusFilterApply}
                    sx={{
                      "& .MuiTypography-root": {
                        fontSize: { xs: "0.750rem", sm: "0.9rem" },
                        marginTop: { xs: "2px" }
                      }
                    }}
                  />
                </Box>

                {/* Service Filter */}
                <Box className={classes.filterButtonContainer}>
                  <FilterSelectButton
                    filterKey={"service"}
                    label={"Service"}
                    menuItems={[{ key: "All", value: null }, ...serviceItems]}
                    setFilterObject={setFilterData}
                    handleApply={handleServiceFilterApply}
                    sx={{
                      "& .MuiTypography-root": {
                        fontSize: { xs: "0.750rem", sm: "0.9rem" },
                        marginTop: { xs: "2px" }
                      }
                    }}
                  />
                </Box>

                <Box className={classes.filterButtonContainer}>
                  <DateRangeSelector
                    label={"Due Date"}
                    dateRange={filterData?.dueDate}
                    handleDateChange={handleDateChange}
                    sx={{
                      width: { xs: "100%", sm: "auto" },
                      "& .MuiTypography-root": {
                        fontSize: { xs: "0.750rem", sm: "0.9rem" },
                        marginTop: { xs: "2px" }
                      }
                    }}
                  />
                </Box>
              </Grid>
            </Grid>
          </Grid>

          {/* ===== SECOND ROW ===== */}
          <Grid
            container
            alignItems="center"
            justifyContent={{ xs: "start", md: "center" }}
            sx={{ mb: 2, flexWrap: "wrap" }}
          >
            <Grid
              item
              xs={12}
              // md="auto"
              sx={{
                mt: { xs: 2, md: 0 },
                display: "flex",
                justifyContent: "flex-start"
              }}
            >
              {/* Wrap click handling in a Box */}
              <Box
                display="flex"
                alignItems="center"
                // onClick={handleButtonClick} // Event delegation for all buttons
              >
                {toggleOption === "COCO" ? (
                  /* === COCO scenario: 2 buttons in a single row === */
                  <Grid container direction="row" spacing={2}>
                    {/* Mark as Ready */}
                    <Grid item id="markAsReadyGrid">
                      <ButtonMui
                        sx={{
                          fontSize: { xs: "0.750rem", sm: "1rem" },
                          width: "16rem",
                          borderRadius: "0.8rem"
                        }}
                        buttonType="primary"
                        data-action="markAsReady"
                        // disabled={isDisabled?.markAsReady}
                        onClick={handleStatusUpdate}
                      >
                        Mark as Ready
                        <CheckCircle style={{ marginLeft: "5px" }} size={24} />
                      </ButtonMui>
                    </Grid>

                    {/* Print Qr Tag */}
                    <Grid item id="printQrTagGrid">
                      <ButtonMui
                        sx={{
                          fontSize: { xs: "0.750rem", sm: "1rem" },
                          borderRadius: "0.8rem"
                        }}
                        buttonType="primary"
                        data-action="printQr"
                      >
                        Print QR Tag
                        <img
                          src={BarCode}
                          alt="Bar Code"
                          style={{ marginLeft: "5px", height: "20px" }}
                        />
                      </ButtonMui>
                    </Grid>
                  </Grid>
                ) : (
                  /* === FOFO scenario: 4 buttons in a single row === */
                  <Grid
                    container
                    direction="row"
                    spacing={2}
                    sx={{
                      justifyContent: {
                        xs: "flex-start",
                        sm: "center"
                      }
                    }}
                  >
                    {/* Send to Workshop */}
                    <Grid item id="sendToWorkshopGrid">
                      <ButtonMui
                        sx={{
                          color: "#FFF !important",
                          fontSize: { xs: "0.750rem", sm: "1rem" },
                          width: "15rem",
                          borderRadius: "0.8rem"
                        }}
                        buttonType="primary"
                        // disabled={isDisabled.sendToWorkshop}
                        data-action="sendToWorkshop"
                        onClick={handleStatusUpdate}
                      >
                        Send to Workshop
                        {/* <ArrowUpRight style={{ marginLeft: "5px" }} size={20} /> */}
                      </ButtonMui>
                    </Grid>
                    {/* Mark as Delivered */}
                    <Grid item id="markAsDeliveredGrid">
                      <ButtonMui
                        sx={{
                          color: "#FFF !important",
                          fontSize: { xs: "0.750rem", sm: "1rem" },
                          width: "20rem",
                          borderRadius: "0.8rem"
                        }}
                        buttonType="primary"
                        data-action="receivedFromWorkshopReady"
                        // disabled={isDisabled?.receivedFromWorkshopReady}
                        onClick={handleStatusUpdate}
                      >
                        Received from Workshop (Ready)
                        {/* <ArrowDownLeft style={{ marginLeft: "5px" }} size={20} /> */}
                      </ButtonMui>
                    </Grid>
                    {/* Received from Workshop */}
                    <Grid item id="receivedFromWorkshopGrid">
                      <ButtonMui
                        sx={{
                          color: "#FFF !important",
                          fontSize: { xs: "0.750rem", sm: "1rem" },
                          borderRadius: "0.8rem"
                        }}
                        buttonType="primary"
                        data-action="receivedFromWorkshopUnrocessed"
                        // disabled={isDisabled?.receivedFromWorkshopUnrocessed}
                        onClick={handleStatusUpdate}
                      >
                        Received from Workshop (Unprocessed)
                        {/* <ArrowDownLeft style={{ marginLeft: "5px" }} size={20} /> */}
                      </ButtonMui>
                    </Grid>
                    {/* Print Qr Tag */}
                    <Grid item id="printQrTagGrid">
                      <ButtonMui
                        sx={{
                          fontSize: { xs: "0.750rem", sm: "1rem" },
                          borderRadius: "0.8rem"
                        }}
                        buttonType="primary"
                        data-action="printQr"
                      >
                        Print Qr Tag
                        <img
                          src={BarCode}
                          alt="Bar Code"
                          style={{ marginLeft: "5px", height: "20px" }}
                        />
                      </ButtonMui>
                    </Grid>
                  </Grid>
                )}
              </Box>
            </Grid>
          </Grid>

          {/* Right: Toggle Button (COCO / FOFO) */}
          <Grid
            item
            xs={12}
            sm="auto"
            md="auto"
            sx={{
              mt: { xs: 2, md: 0 },
              display: "flex",
              justifyContent: { xs: "center", md: "flex-end" }
            }}
          >
            <ToggleButtonGroup
              value={toggleOption}
              exclusive
              onChange={handleToggleChange}
            >
              <ToggleButton value="COCO">COCO</ToggleButton>
              <ToggleButton value="FOFO">FOFO</ToggleButton>
            </ToggleButtonGroup>
          </Grid>
        </>
      )}

      {/* {isAdmin ? <SelectStore /> : <></>} */}

      {/* <Grid container onClick={handleButtonClick} gap={2}>
        <Grid item md={2.5} xs={12} sm={12} id="sendToWorkshopGrid">
          <Button
            sx={{
              backgroundColor: isDisabled.sendToWorkshop ? "white" : "#FEEBB6",
              borderRadius: "10px",
              border: "1px solid #FDDD83",
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              textTransform: "none",
              width: "100%",
              "&:hover": {
                backgroundColor:
                  ordersSelected.length === 0 ||
                  !ordersSelected.every(order => order.status === "In-Process")
                    ? "white"
                    : "#F0D177"
              },
              padding: 2,
              gap: 1
            }}
            disabled={isDisabled.sendToWorkshop}
            data-action="sendToWorkshop"
          >
            <Garage size={25} color="black" />
            <Typography sx={{ color: "black" }}>Send To Workshop</Typography>
          </Button>
        </Grid>
        <Grid item md={5} xs={12} sm={12} id="receivedFromWorkshopGrid">
          <Button
            sx={{
              backgroundColor: isDisabled.receivedFromWorkshop
                ? "white"
                : "#FEEBB6",
              borderRadius: "10px",
              border: "1px solid #FDDD83",
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              textTransform: "none",
              width: "100%",
              "&:hover": {
                backgroundColor:
                  ordersSelected.length === 0 ||
                  !ordersSelected.every(order => order.status === "At Workshop")
                    ? "white"
                    : "#F0D177"
              },
              padding: 2,
              gap: 1
            }}
            disabled={isDisabled.receivedFromWorkshop}
            data-action="receivedFromWorkshop"
          >
            <Archive size={25} color="black" style={{ flexShrink: 0 }} />
            <Typography sx={{ color: "black" }}>
              Received from Workshop (Ready/Unprocessed)
            </Typography>
          </Button>
        </Grid>
        <Grid item md={2.5} xs={12} sm={12} id="markAsDeliveredGrid">
          <Button
            sx={{
              backgroundColor: isDisabled.markAsDelivered ? "white" : "#FEEBB6",
              borderRadius: "10px",
              border: "1px solid #FDDD83",
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              textTransform: "none",
              width: "100%",
              "&:hover": {
                backgroundColor:
                  ordersSelected.length === 0 ||
                  !ordersSelected.every(order => order.status === "Ready")
                    ? "white"
                    : "#F0D177"
              },
              padding: 2,
              gap: 1
            }}
            disabled={isDisabled.markAsDelivered}
            data-action="markAsDelivered"
          >
            <Truck size={25} color="black" />
            <Typography sx={{ color: "black" }}>Mark as Delivered</Typography>
          </Button>
        </Grid>
      </Grid> */}
      {!orderId && (
        <Grid container sx={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <Typography
            variant="h5"
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 1
            }}
          >
            Total Orders:{" "}
            {customerLoading ? (
              <span>
                <CustomLoader size={20} />
              </span>
            ) : (
              totalCount
            )}
            {qs.screen && screens?.[qs.screen]
              ? ` (${screens[qs.screen]})`
              : ""}
          </Typography>
          {/* <Typography variant="h5">Total garments: 100</Typography> */}
        </Grid>
      )}

      <Box className={classes.container}>
        {/* <Stack
        direction="row"
        justifyContent={"space-between"}
        alignItems={"center"}
        sx={{ padding: "0 1rem" }}
      > */}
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
        </Tabs> */}

        {/* {JSON.stringify(filterData)} */}
        {/* <Stack
        className={classes.filterBox}
        direction={"row"}
        justifyContent={""}
        alignItems={"center"}
      ></Stack> */}
        {!orderId ? (
          <OrderManagementTable
            rows={orderRows}
            customerLoading={customerLoading}
            selected={ordersSelected}
            selectOrders={setOrdersSelected}
            ref={orderTable}
            orderListLoadMore={orderListLoadMore}
            orderListRefetch={orderListRefetch}
            isMultiOrderPage={isMultiOrderPage}
            pagination={pagination}
            totalCount={totalCount}
            sortBy={sortBy}
            setSortBy={setSortBy}
            bulkOrderStatusUpdate={bulkOrderStatusUpdate}
            bulkOrderLineStatusUpdate={bulkOrderLineStatusUpdate}
            page={page}
            setPage={setPage}
            rowsPerPage={rowsPerPage}
            setRowsPerPage={setRowsPerPage}
            handleLineClick={handleLineCheckBoxClick}
            setOpenDialog={setOpenDialog}
          />
        ) : (
          <OrderGarmentDetail
            bulkOrderLineStatusUpdate={bulkOrderLineStatusUpdate}
            ordersSelected={ordersSelected}
            setOrdersSelected={setOrdersSelected}
            handleLineClick={handleLineCheckBoxClick}
          />
        )}
        <OrderInvalidActionDialog
          handleClose={handleClose}
          open={isInvalidActionDialogOpen}
          status={invalidActionStatus}
        />

        {/* <OrderReturnOrderDialog
          open={returnDialog}
          close={() => {
            setReturnDialog(false);
          }}
          orderLines={ordersSelected}
          bulkOrderLineStatusUpdate={bulkOrderLineStatusUpdate}
          // orderDetails={orderRows}
        /> */}

        <OrderManagementBulkActionDialog
          openDialog={openDialog}
          setOpenDialog={setOpenDialog}
          handleClose={handleBulkDialogClose}
          refetch={orderListRefetch}
          setOrdersSelected={setOrdersSelected}
          setPage={setPage}
        />
      </Box>
    </>
  );
};

export default OrderManagementTableContainer;
