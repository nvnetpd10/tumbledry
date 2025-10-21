import BarCode from "@assets/images/Barcode.svg";
import useUser from "@saleor/hooks/useUser";
import { IconButton, makeStyles } from "@material-ui/core";
import { useTheme } from "@material-ui/core/styles";
import {
  Box,
  Grid,
  Typography
} from "@mui/material";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle
} from "@mui/material";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { X } from "@phosphor-icons/react";
import { ArrowDownLeft } from "@phosphor-icons/react/dist/ssr/ArrowDownLeft";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import ButtonMui from "@saleor/components/ButtonMui";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import FilterSelectMui from "@saleor/components/FilterSelect/CommonFilter";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import SearchBarMui from "@saleor/components/SearchBarMui";
import { useServices } from "@saleor/containers/CheckoutState/queries";
import useUser from "@saleor/hooks/useUser.ts";
import { isUserAdmin } from "@saleor/misc";
import { parseJson } from "@saleor/misc";
import { OrderStatusFilter } from "@saleor/types/globalTypes";
import { OrderLineStatusEnum } from "@saleor/types/globalTypes";
import {
  OrderDirection,
  ServiceOrderField,
  ServiceTypeFilterEnum
} from "@saleor/types/globalTypes";
import { debounce, first } from "lodash";
import { DateRange } from "materialui-daterange-picker";
import moment from "moment-timezone";
import { parse as parseQs } from "qs";
import React, { useEffect, useMemo, useState } from "react";

import useNotifier from "../../hooks/useNotifier";
import {
  useOrderBulkStatusUpdate,
  useOrderLineBulkStatusUpdate
} from "../mutations";
import { useOrdersList } from "../queries";
import OrderInvalidActionDialog from "./OrderInvalidActionDialog";
import OrderManagementBulkActionDialog from "./OrderManagementBulkActionDialog";
import OrderManagementTable from "./OrderManagementTable";
import OrderReturnOrderDialog from "./OrderReturnOrderDialog";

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

const OrderManagementTableContainer = () => {
  const { store } = useUser();
  const classes = useStyles();
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(0);
  const orderTable = React.useRef();
  const [filterRSM, setFilterRSM] = useState<string>("RSM 01");

  const [ordersSelected, setOrdersSelected] = useState<[]>([]);
  const [open, setOpen] = React.useState(false);
  const [listData, setListData] = React.useState(orderRows);
  const [toggleOption, setToggleOption] = useState("COCO");
  const [isWorkshopModalOpen, setIsWorkshopModalOpen] = useState(false);
  const [workshopModalText, setWorkshopModalText] = useState("");
  const [filterOrderStatus, setfilterOrderStatus] = useState<string>("All");
  const [filterService, setfilterService] = useState<string>("All");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [dateRange, setDateRange] = React.useState<DateRange>({});
  const [selectedDate, setSelectedDate] = useState(""); // State for the selected
  const [sortBy, setSortBy] = useState({ direction: "DESC", field: "NUMBER" });
  const [returnDialog, setReturnDialog] = useState(false);
  const qs = parseQs(location.search.substr(1));
  const QuerystatusFitler = extractValidEnumValues(
    qs?.status?.split(",") || []
  );
  function extractValidEnumValues(input: string[]): OrderStatusFilter[] {
    const enumValues = Object.values(OrderStatusFilter);
    return input.filter(value =>
      enumValues.includes(value as OrderStatusFilter)
    ) as OrderStatusFilter[];
  }
  const [pendingAction, setPendingAction] = useState(null);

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

  const notify = useNotifier();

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
      console.error("Error Updating Order Status", error);
      notify({
        status: "error",
        text: error.message,
        defaultMessage: "Error updating order status"
      });
    }
  });

  const { data: serviceData, loading: serviceLoading, error } = useServices({
    displayLoader: true,
    variables: {
      first: 20,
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

  // date
  const [invalidActionStatus, setInvalidActionStatus] = React.useState(null);
  const [
    isInvalidActionDialogOpen,
    setIsInvalidActionDialogOpen
  ] = React.useState(false);

  const [showDatePicker, setShowDatePicker] = useState(false); // State for toggling the date picker
  const inputDateRef = React.useRef(null);
  const isMultiOrderPage = false;
  const { user } = useUser();
  const handleClose = () => {
    setIsInvalidActionDialogOpen(false);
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

  const isAdmin = isUserAdmin(user) || false;

  const handleDateChange = (range: DateRange) => {
    setFilterData(prev => ({
      ...prev,
      dueDate: range
    }));
  };

  const serviceItems = useMemo(() => {
    if (serviceLoading) {
      return [{ key: "All", value: "null" }];
    }
    return [
      { key: "All", value: null },
      ...(serviceData?.serviceUnits?.edges?.map(edge => ({
        key: edge.node.name || "Unknown",
        value: edge.node.id || ""
      })) || [])
    ];
  }, [serviceLoading, serviceData]);

  const handleServiceFilterApply = id => {
    if (id === "All") {
      setFilterData(prev => ({ ...prev, service: {} }));
    } else {
      setFilterData(prev => ({ ...prev, service: id }));
    }
  };
  // const isDisabled = {
  //   sendToWorkshop:
  //     ordersSelected?.length === 0 ||
  //     !ordersSelected?.every(order => order?.status === "In-Process"),
  //   receivedFromWorkshopUnrocessed:
  //     ordersSelected?.length === 0 ||
  //     !ordersSelected?.every(order => order?.status === "At Workshop"),
  //   receivedFromWorkshopReady:
  //     ordersSelected?.length === 0 ||
  //     !ordersSelected?.every(order => order?.status === "Ready")
  // };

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
              if (order.orderNo.toLowerCase() === el.orderNo.toLowerCase()) {
                el.status = "At-Workshop";
              }
              setListData(updatedListData);

              // Set text or pass any data you want to show in the modal
              setWorkshopModalText(
                "Order sent to Workshop. Here is your Workshop Note Summary!"
              );
              // Open the modal
              setIsWorkshopModalOpen(true);

              break;

            case "receivedFromWorkshopUnrocessed":
              if (order.orderNo.toLowerCase() === el.orderNo.toLowerCase()) {
                el.status = "Ready";
              }
              setListData(updatedListData);
              break;
            case "receivedFromWorkshopReady":
              if (order.orderNo.toLowerCase() === el.orderNo.toLowerCase()) {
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

  const handleToggleChange = (event, newValue) => {
    if (newValue !== null) {
      setOrdersSelected([]);
      setToggleOption(newValue);
    }
  };
  const dateSelected = dateRange?.startDate && dateRange?.endDate;
  const [filterData, setFilterData] = React.useState({
    orderStatus: null,
    dueDate: null,
    service: null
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
        ...(QuerystatusFitler.length
          ? {
              status: QuerystatusFitler,
              ...(!filterData?.dueDate
                ? {
                    deliveryDate: {
                      gte: moment().format("YYYY-MM-DD"),
                      lte: moment()
                        .add(1, "day")
                        .format("YYYY-MM-DD")
                    }
                  }
                : {})
            }
          : {}),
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
        ...({})
      },
      sortBy
    }
  });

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
        setOpenDialog({
          enable: false,
          dialog: "",
          submit: () => {},
          closeDialog: () => {},
          message: null,
          mutation: null,
          mutationResult: null
        });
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

  const pagination = data?.orders?.pageInfo || {};
  const totalCount = data?.orders?.totalCount || 0;

  const orderRows =
    data?.orders?.edges?.map(order => {
      const node = order?.node;
      const number = node?.number;

      const obj = parseJson(order?.node?.garmentStatus);
      // Desired keys in specific order

      const result = Object.entries(obj)
        .map(([key, value]) => `${key}:${value}`)
        .join(", ");

      return { ...node, number: "ORD-" + number, garmentStatus: result };
    }) || [];

  // const tabs = [{ count: rows.length, value: "", label: "All" }];
  const toggle = () => setOpen(!open);
  const theme = useTheme();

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
  const debounceSearchHandler = React.useCallback(
    debounce((search: string) => {
      setSearchQuery(search);
    }, 300),
    []
  );
  const handleFilterApply = () => {
    // console.log(filterData);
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

  return (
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

        <Grid item xs={12} md={12} lg="auto">
          <Grid
            container
            sx={{
              justifyContent: {
                xs: "flex-start",
                sm: "flex-start",
                md: "flex-start",
                lg: "flex-end"
              },
              flexDirection: "row",
              flexWrap: "wrap",
              marginTop: "1.5rem",
              gap: 1.5
            }}
          >
            {/* Order Status Filter */}
            <Box className={classes.filterButtonContainer}>
              {/* <FilterSelectMui
                value={filterOrderStatus}
                label="Order Status"
                items={[
                  "All",
                  "In Process",
                  "In Process- At Store",
                  "At Workshop- Partial Ready",
                  "Ready- Ready for Dispatch",
                  "Partially Delivered",
                  "Delivered"
                ]}
                onChange={event => {
                  const value: string = (event.target as HTMLInputElement)
                    .value;
                  setfilterOrderStatus(value);
                }}
              /> */}

              {/* <FilterSelectButton
                filterKey={"orderStatus"}
                label={"Orders Status"}
                menuItems={[
                  "All",
                  "In Process",
                  "In Process- At Store",
                  "At Workshop- Partial Ready",
                  "Ready- Ready for Dispatch",
                  "Partially Delivered",
                  "Delivered"
                ]}
                setFilterObject={setFilterData}
                handleApply={handleFilterApply}
                sx={{
                  "& .MuiTypography-root": {
                    fontSize: { xs: "0.750rem", sm: "1rem" },
                    marginTop: { xs: "2px" }
                  }
                }}
              /> */}
            </Box>

            {/* Service Filter */}

            {/* <FilterSelectButton
                filterKey={"service"}
                label={"Service"}
                menuItems={[
                  "All",
                  "Laundry",
                  "Dry Cleaning",
                  "Carpet Cleaning",
                  "Steam Iron"
                ]}
                setFilterObject={setFilterData}
                handleApply={handleFilterApply}
                sx={{
                  "& .MuiTypography-root": {
                    fontSize: { xs: "0.750rem", sm: "1rem" },
                    marginTop: { xs: "2px" }
                  }
                }}
              /> */}
            {/* Service Filter */}
            <Box className={classes.filterButtonContainer}>
              <FilterSelectButton
                filterKey={"service"}
                label={"Service"}
                menuItems={[{ All: null }, ...serviceItems]}
                setFilterObject={setFilterData}
                handleApply={handleServiceFilterApply}
                sx={{
                  "& .MuiTypography-root": {
                    fontSize: { xs: "0.750rem", sm: "1rem" },
                    marginTop: { xs: "2px" }
                  }
                }}
              />
            </Box>

            {/* Due Date Button */}

            {/* <ButtonMui
                buttonType="secondary"
                className={classes.filterButton}
                onClick={() => {
                  inputDateRef.current.showPicker();
                }}
                sx={{
                  color: "Black !important",
                  border: "2px solid Black !important",
                  borderRadius: "10px",
                  minWidth: "120px",
                  height: "40px",
                  fontSize: "15.5px",
                  textTransform: "none"
                }}
              >
                {selectedDate ? (
                  <>
                    <MinusCircle size={22} style={{ marginRight: "8px" }} /> Due
                    Date:
                    <Typography
                      sx={{
                        fontSize: "15.56px",
                        color: "rgba(231, 122, 80, 1)",
                        marginLeft: "4px",
                        "& .MuiTypography-root": {
                          fontSize: { xs: "0.750rem", sm: "1rem" },
                          marginTop: { xs: "2px" }
                        }
                      }}
                      variant="body1"
                    >
                      {moment(selectedDate).format("DD MMM YYYY")}
                    </Typography>
                  </>
                ) : (
                  <>
                    Due Date
                    <CalendarCheck
                      weight="bold"
                      style={{ marginLeft: "5px" }}
                      size={20}
                    />
                  </>
                )}
              </ButtonMui> */}
            <Box className={classes.filterButtonContainer}>
              <DateRangeSelector
                label="Due Date"
                dateRange={filterData?.dueDate}
                handleDateChange={handleDateChange}
                sx={{
                  width: { xs: "100%", sm: "auto" },
                  "& .MuiTypography-root": {
                    fontSize: "0.750rem"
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
                      fontSize: { xs: "0.750rem", sm: "1rem" }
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
                      fontSize: { xs: "0.750rem", sm: "1rem" }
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
                      fontSize: { xs: "0.750rem", sm: "1rem" }
                    }}
                    buttonType="primary"
                    // disabled={isDisabled.sendToWorkshop}
                    data-action="sendToWorkshop"
                    onClick={handleStatusUpdate}
                  >
                    Send to Workshop
                    <ArrowUpRight style={{ marginLeft: "5px" }} size={20} />
                  </ButtonMui>
                </Grid>
                {/* Mark as Delivered */}
                <Grid item id="markAsDeliveredGrid">
                  <ButtonMui
                    sx={{
                      color: "#FFF !important",
                      fontSize: { xs: "0.750rem", sm: "1rem" }
                    }}
                    buttonType="primary"
                    data-action="receivedFromWorkshopReady"
                    // disabled={isDisabled?.receivedFromWorkshopReady}
                    onClick={handleStatusUpdate}
                  >
                    Received from Workshop (Ready)
                    <ArrowDownLeft style={{ marginLeft: "5px" }} size={20} />
                  </ButtonMui>
                </Grid>
                {/* Received from Workshop */}
                <Grid item id="receivedFromWorkshopGrid">
                  <ButtonMui
                    sx={{
                      color: "#FFF !important",
                      fontSize: { xs: "0.750rem", sm: "1rem" }
                    }}
                    buttonType="primary"
                    data-action="receivedFromWorkshopUnrocessed"
                    // disabled={isDisabled?.receivedFromWorkshopUnrocessed}
                    onClick={handleStatusUpdate}
                  >
                    Received from Workshop (Unprocessed)
                    <ArrowDownLeft style={{ marginLeft: "5px" }} size={20} />
                  </ButtonMui>
                </Grid>
                {/* Print Qr Tag */}
                <Grid item id="printQrTagGrid">
                  <ButtonMui
                    sx={{
                      fontSize: { xs: "0.750rem", sm: "1rem" }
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

      {/* ===== Table & Dialog Section ===== */}
      <Box className={classes.container}>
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
          bulkOrderLineStatusUpdate={bulkOrderLineStatusUpdate}
          bulkOrderStatusUpdate={bulkOrderStatusUpdate}
          page={page}
          setPage={setPage}
          rowsPerPage={rowsPerPage}
          setRowsPerPage={setRowsPerPage}
        />
        <OrderInvalidActionDialog
          handleClose={handleClose}
          open={isInvalidActionDialogOpen}
          status={invalidActionStatus}
        />
      </Box>
      <Dialog
        open={isWorkshopModalOpen}
        onClose={() => setIsWorkshopModalOpen(false)}
        maxWidth="md"
        fullWidth
        sx={{
          "& .MuiPaper-root": {
            borderRadius: "12px", // Adjust to match your design
            maxWidth: "600px" // or whatever width you prefer
          }
        }}
      >
        {/* Header */}
        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          sx={{ padding: "16px 24px" }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Workshop Note Summary
          </Typography>
          <IconButton
            onClick={() => setIsWorkshopModalOpen(false)}
            sx={{ color: "#000" }}
          >
            <X size={24} />
          </IconButton>
        </Box>

        {/* Body with just text */}
        <DialogContent dividers sx={{ padding: "0 24px 24px 24px" }}>
          <Typography variant="body1" sx={{ mb: 3 }}>
            {workshopModalText}
          </Typography>

          {/* Print Button */}
          <Box textAlign="center">
            <ButtonMui
              sx={{
                fontSize: { xs: "0.750rem", sm: "1rem" }
              }}
              buttonType="primary"
            >
              Print
            </ButtonMui>
          </Box>
        </DialogContent>
      </Dialog>
      <OrderReturnOrderDialog
        open={returnDialog}
        close={() => {
          setReturnDialog(false);
        }}
        orderLines={ordersSelected}
        bulkOrderLineStatusUpdate={bulkOrderLineStatusUpdate}
      />

      <OrderManagementBulkActionDialog
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        handleClose={handleBulkDialogClose}
        refetch={orderListRefetch}
        setOrdersSelected={setOrdersSelected}
        setPage={setPage}
      />
    </>
  );
};

export default OrderManagementTableContainer;
