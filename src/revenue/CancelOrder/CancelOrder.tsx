import { useTheme } from "@material-ui/core";
import { Box, IconButton, Stack, Typography } from "@mui/material";
import { Eye, Plus } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomMonthPicker from "@saleor/components/CustomMonthPicker/CustomMonthPicker";
import { useOrdersList } from "@saleor/order/queries";
import { OrderStatusFilter } from "@saleor/types/globalTypes";
import { Moment } from "moment";
import moment from "moment-timezone";
import React, { FC, Dispatch, SetStateAction, useState } from "react";

import useUser from "../../hooks/useUser";
import { OrderDirection } from "@saleor/types/globalTypes";
import CancelOrderActions from "../components/CancelOrderActions";
import ExportCancelOrderButton from "../components/ExportCancelOrderButton";
import SummaryContainer from "../components/SummaryContainer";
import { useCancelOrderSummaryQuery } from "../queries";

interface CancelOrderProps {
  selectedMonth: moment.Moment | null;
  setSelectedMonth: Dispatch<SetStateAction<moment.Moment | null>>;
}

const cancelSummaryDataColumn = () => {
  const theme = useTheme();
  return [
    // {
    //   formatter: (row): React.ReactNode => (
    //     <Stack
    //       direction="row"
    //       spacing={2}
    //       sx={{ alignItems: "center", justifyContent: "center" }}
    //     >
    //       <Typography
    //         variant="body2"
    //         sx={{
    //           // fontSize: "0.9rem",
    //           // fontWeight: "900",
    //           padding: "0 0.5rem"
    //         }}
    //         marginLeft="5px"
    //       >
    //         {row?.dateField && moment(row.dateField).isValid()
    //           ? moment(row.dateField).format("DD-MM-YYYY")
    //           : "N/A"}
    //       </Typography>
    //     </Stack>
    //   ),
    //   name: "Cancellation Date",
    //   width: "100px",
    //   key: "dateField",
    //   border: "unset",
    //   align: "center",
    //   paddingLeft: "0",
    //   stylesHead: {
    //     fontSize: "0.8rem !important",
    //     fontWeight: "bold",
    //     background: theme.palette.grey[200],
    //     py: "1rem"
    //   },
    //   stylesBody: {
    //     border: `1px solid ${theme.palette.grey[200]}`,

    //     // padding: "0 !important",
    //     background: "rgba(249, 250, 251, 1)"
    //   }
    // },
    {
      formatter: (row): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              // fontSize: "0.8rem",
              // fontWeight: "900",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {row?.orderCount || 0}
          </Typography>
        </Stack>
      ),
      name: "Total Orders Created",
      width: "100px",
      // key: "id",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        fontSize: "0.8rem !important",
        fontWeight: "bold",
        background: theme.palette.grey[200],
        py: "1rem"
      },
      stylesBody: {
        border: `1px solid ${theme.palette.grey[200]}`,
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              // fontSize: "0.8rem",
              // fontWeight: "900",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            ₹ {row?.totalValue || 0}
          </Typography>
        </Stack>
      ),
      name: "Total Orders Created Value",
      width: "100px",
      // key: "id",
      border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        fontSize: "0.8rem !important",
        fontWeight: "bold",
        background: theme.palette.grey[200],
        py: "1rem"
      },
      stylesBody: {
        border: `1px solid ${theme.palette.grey[200]}`,

        // padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row, index): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              // fontSize: "0.8rem",
              // fontWeight: "500",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {/* {row?.node?.slot?.date && moment(row?.node?.slot?.date).isValid()
              ? moment(row?.node?.slot?.date).format("DD-MM-YYYY")
              : "NA"} */}
            {row.cancelOrderCount || 0}
          </Typography>
        </Stack>
      ),
      name: "Total Orders Cancelled",
      width: "120px",
      border: "unset",
      // key: "date",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        fontSize: "0.8rem !important",

        fontWeight: "bold",

        border: `1px solid ${theme.palette.grey[200]}`,

        // paddingTop: "20px !important",
        // paddingBottom: "20px !important",

        background: theme.palette.grey[200]
      },
      stylesBody: {
        border: `1px solid ${theme.palette.grey[200]}`,

        // padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row, index): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ padding: "0 0.5rem" }}
            marginLeft="5px"
          >
            {row.orderCancelCountPercentage || 0}%
          </Typography>
        </Stack>
      ),
      name: "Orders Cancelled %",
      width: "120px",
      border: "unset",
      // key: "date",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        fontSize: "0.8rem !important",

        fontWeight: "bold",

        border: `1px solid ${theme.palette.grey[200]}`,

        // paddingTop: "20px !important",
        // paddingBottom: "20px !important",

        background: theme.palette.grey[200]
      },
      stylesBody: {
        border: `1px solid ${theme.palette.grey[200]}`,

        // padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              // fontSize: "0.8rem",
              // fontWeight: "500",
              padding: "0 0.5rem"
            }}
            marginLeft="5px"
          >
            {/* {row?.node?.slot?.date && moment(row?.node?.slot?.date).isValid()
              ? moment(row?.node?.slot?.date).format("DD-MM-YYYY")
              : "NA"} */}
            ₹ {row?.cancelTotalValue || 0}
          </Typography>
        </Stack>
      ),
      name: "Total Cancelled Orders Value",
      width: "120px",
      border: "unset",
      // key: "date",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        fontSize: "0.8rem !important",

        fontWeight: "bold",

        border: `1px solid ${theme.palette.grey[200]}`,

        // paddingTop: "20px !important",
        // paddingBottom: "20px !important",

        background: theme.palette.grey[200]
      },
      stylesBody: {
        border: `1px solid ${theme.palette.grey[200]}`,

        // padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (row, index): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ padding: "0 0.5rem" }}
            marginLeft="5px"
          >
            {row.orderCancelValuePercentage || "0"}%
          </Typography>
        </Stack>
      ),
      name: "Cancelled Orders Value %",
      width: "120px",
      border: "unset",
      // key: "date",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        fontSize: "0.8rem !important",

        fontWeight: "bold",

        border: `1px solid ${theme.palette.grey[200]}`,

        // paddingTop: "20px !important",
        // paddingBottom: "20px !important",

        background: theme.palette.grey[200]
      },
      stylesBody: {
        border: `1px solid ${theme.palette.grey[200]}`,

        // padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    }
  ];
};

const CancelOrder: FC<CancelOrderProps> = ({
  selectedMonth,
  setSelectedMonth
}) => {
  const [modal, setModal] = useState<boolean>(false);
  const { store } = useUser();
  const [datePickerView, setDatePickerView] = useState("month");
  const [openDialog, setOpenDialog] = useState<object>({
    dialog: "",
    enable: false,
    onSubmit: () => {},
    onClose: () => {},
    data: {}
  });
  const {
    data: cancelOrderSummaryData,
    loading: cancelOrderSummaryLoading,
    error: cancelOrderSummaryError,
    refetch: cancelOrderSummaryRefetch
  } = useCancelOrderSummaryQuery({
    displayLoader: true,
    variables: {
      storeId: store.id,
      dateRange: {
        gte: selectedMonth
          ? selectedMonth
              .clone()
              .startOf("month")
              .format("YYYY-MM-DD")
          : moment()
              .startOf("month")
              .format("YYYY-MM-DD"),
        lte: selectedMonth
          ? selectedMonth
              .clone()
              .endOf("month")
              .format("YYYY-MM-DD")
          : moment()
              .endOf("month")
              .format("YYYY-MM-DD")
      }
    },
    skip: !store?.id || !Object.keys(selectedMonth).length
  });
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(0);
  const [sortOrder, setSortOrder] = React.useState<"asc" | "desc">("asc");
  const [sortOrderBy, setSortOrderBy] = React.useState<string | null>(null);
  const handleListSortChange = (newSortOrder, newSortOrderBy) => {
    setSortOrder(newSortOrder);
    setSortOrderBy(newSortOrderBy);
    setPage(0);
  };
  const {
    data: ordersListData,
    loading: ordersListDataLoading,
    error: ordersListDataError,
    loadMore: ordersListLoadMoreData,
    refetch: ordersListRefetch
  } = useOrdersList({
    displayLoader: true,
    variables: {
      first: rowsPerPage,
      filter: {
        store: [store?.id],
        status: [OrderStatusFilter.CANCELED],
        created: {
          gte: selectedMonth
            ? selectedMonth
                .clone()
                .startOf("month")
                .format("YYYY-MM-DD")
            : moment()
                .startOf("month")
                .format("YYYY-MM-DD"),
          lte: selectedMonth
            ? selectedMonth
                .clone()
                .endOf("month")
                .format("YYYY-MM-DD")
            : moment()
                .endOf("month")
                .format("YYYY-MM-DD")
        }
      },
      ...(sortOrder && sortOrderBy
        ? {
            sortBy: {
              direction:
                sortOrder === "asc" ? OrderDirection.ASC : OrderDirection.DESC,
              field: sortOrderBy
            }
          }
        : {})
    },
    skip: !store?.id
  });

  const handleChangePage = (event: unknown, newPage: number) => {
    const currentPage = newPage + 1;
    const totalRows = currentPage * rowsPerPage;
    const pageInfo = ordersListData.orders?.pageInfo;
    if (
      totalRows > ordersListData.orders?.edges?.length &&
      pageInfo?.hasNextPage
    ) {
      ordersListLoadMoreData(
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
          after: pageInfo?.endCursor
        }
      );
    }
    setPage(newPage);
  };
  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const rowsPerPageNew = parseInt(event.target.value, 10);
    setRowsPerPage(rowsPerPageNew);
    setPage(0);
  };

  React.useEffect(() => {
    setPage(0);
    setRowsPerPage(10);
    ordersListRefetch();
    cancelOrderSummaryRefetch();
  }, [store?.id]);

  React.useEffect(() => {
    setPage(0);
  }, [rowsPerPage]);

  const handleClose = () => {
    setOpenDialog({
      dialog: "",
      enable: false,
      onSubmit: () => {},
      onClose: () => {},
      data: {}
    });
  };

  const visibleRows = React.useMemo(
    () =>
      [...(ordersListData?.orders?.edges || [])].slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
      ),
    [page, rowsPerPage, ordersListDataLoading]
  );

  // const CancelOrderListRows = [
  //   {
  //     orderNumber: (
  //       <Typography sx={{ textDecoration: "underline", cursor: "pointer" }}>
  //         T13720
  //       </Typography>
  //     ),
  //     orderBillValue: "Rs 1000",
  //     reasonOfCancellation: "TAT Issue",
  //     detailRemark: (
  //       <Stack direction={"row"} alignItems={"center"}>
  //         Lorem Ipsum <ArrowUp size={18} />
  //       </Stack>
  //     ),
  //     service: "DC",
  //     totalGarments: "50",
  //     viewCancelLog: modalButton
  //   },
  //   {
  //     orderNumber: (
  //       <Typography sx={{ textDecoration: "underline", cursor: "pointer" }}>
  //         T13720
  //       </Typography>
  //     ),
  //     orderBillValue: "Rs 500",
  //     reasonOfCancellation: "Customer Denied",
  //     detailRemark: (
  //       <Stack direction={"row"} alignItems={"center"}>
  //         Lorem Ipsum <ArrowDown size={18} />
  //       </Stack>
  //     ),
  //     service: "Laundry",
  //     totalGarments: "10",
  //     viewCancelLog: modalButton
  //   },
  //   {
  //     orderNumber: (
  //       <Typography sx={{ textDecoration: "underline", cursor: "pointer" }}>
  //         T13720
  //       </Typography>
  //     ),
  //     orderBillValue: "Rs 1200",
  //     reasonOfCancellation: "Wrong Bill",
  //     detailRemark: (
  //       <Stack direction={"row"} alignItems={"center"}>
  //         Lorem Ipsum <ArrowDown size={18} />
  //       </Stack>
  //     ),
  //     service: "Steam Iron",
  //     totalGarments: "60",
  //     viewCancelLog: modalButton
  //   },
  //   {
  //     orderNumber: (
  //       <Typography sx={{ textDecoration: "underline", cursor: "pointer" }}>
  //         T13720
  //       </Typography>
  //     ),
  //     orderBillValue: "Rs 1500",
  //     reasonOfCancellation: "Lorem Ipsum",
  //     detailRemark: (
  //       <Stack direction={"row"} alignItems={"center"}>
  //         Lorem Ipsum <ArrowUp size={18} />
  //       </Stack>
  //     ),
  //     service: "Shoes",
  //     totalGarments: "20",
  //     viewCancelLog: modalButton
  //   }
  // ];

  const handleMonthChange = newValue => {
    if (datePickerView === "month") {
      setSelectedMonth(newValue);
    } else {
      return;
    }
  };

  const cancelOrderSummaryActionsButtons = (
    <>
      <CustomMonthPicker
        iconProps={{ icon: <Plus size={18} style={{ marginRight: "5px" }} /> }}
        value={selectedMonth}
        views={["year", "month"]}
        view={datePickerView}
        maxDate={moment()}
        onViewChange={newView => setDatePickerView(newView)}
        onChange={handleMonthChange}
        inputFormat="DD-MM-YYYY"
      />
    </>
  );

  const cancelOrderListActionsButtons = (
    <>
      <ExportCancelOrderButton selectedMonth={selectedMonth} />
    </>
  );

  // const cancelSummaryDataRows =
  //   cancelOrderSummaryData?.cancelOrderSummary?.cancelOrderSummaryData.filter(
  //     row => row.cancelTotalValue !== 0
  //   ) || [];

  const cancelOrderListColumn = React.useMemo(() => {
    const theme = useTheme();
    return [
      {
        formatter: (row): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                // fontSize: "0.9rem",
                fontWeight: "700",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.number ? `T${row.node.number}` : "N/A"}
            </Typography>
          </Stack>
        ),
        name: "Order No.",
        width: "100px",
        key: "NUMBER",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,

          // padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                // fontSize: "0.9rem",
                // fontWeight: "900",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {moment(row.node.created).isValid()
                ? moment(row.node.created).format("DD-MM-YYYY")
                : "N/A"}
            </Typography>
          </Stack>
        ),
        name: "Created Date",
        key: "CREATION_DATE",
        border: "unset",
        align: "center",
        width: "120px",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem",
          width: "120px"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,

          // padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                // fontSize: "0.9rem",
                // fontWeight: "900",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.returnedGarments.edges.length > 0 &&
              moment(
                row.node.returnedGarments.edges[0].node.createdOn
              ).isValid()
                ? moment(
                    row.node.returnedGarments.edges[0].node.createdOn
                  ).format("DD-MM-YYYY")
                : "N/A"}
            </Typography>
          </Stack>
        ),
        name: "Cancellation Date",
        width: "130px",
        key: "CANCEL_ORDER_DATE",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          width: "140px",
          py: "1rem"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,

          // padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                // fontSize: "0.8rem",
                // fontWeight: "900",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              ₹ {row?.node?.totalNetAmount || 0}
            </Typography>
          </Stack>
        ),
        name: "Order Bill Value",
        width: "100px",
        // key: "id",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,

          // padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                // fontSize: "0.8rem",
                // fontWeight: "900",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.returnedGarments?.edges?.length > 0 &&
              Boolean(row?.node?.returnedGarments?.edges[0]?.node?.reason)
                ? row.node.returnedGarments.edges[0].node.reason
                : "N/A"}
            </Typography>
          </Stack>
        ),
        name: "Reason of Cancellation",
        width: "100px",
        // key: "id",
        border: "unset",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,

          // padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      // {
      //   formatter: (row, index): React.ReactNode => (
      //     <Stack
      //       direction="row"
      //       spacing={2}
      //       sx={{ alignItems: "center", justifyContent: "center" }}
      //     >
      //       <Typography
      //         variant="body2"
      //         sx={{
      //           // fontSize: "0.8rem",
      //           // fontWeight: "500",
      //           padding: "0 0.5rem"
      //         }}
      //         marginLeft="5px"
      //       >
      //         {row?.node?.customerNote || "N/A"}
      //       </Typography>
      //     </Stack>
      //   ),
      //   name: "Detail Remark",
      //   width: "120px",
      //   border: "unset",
      //   // key: "date",
      //   align: "center",
      //   paddingLeft: "0",
      //   stylesHead: {
      //     fontSize: "0.8rem !important",
      //     fontWeight: "bold",
      //     background: theme.palette.grey[200],
      //     py: "1rem"
      //   },
      //   stylesBody: {
      //     border: `1px solid ${theme.palette.grey[200]}`,

      //     // padding: "0 !important",
      //     background: "rgba(249, 250, 251, 1)"
      //   }
      // },
      {
        formatter: (row, index): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{ padding: "0 0.5rem" }}
              marginLeft="5px"
            >
              {row.node?.service?.name || "N/A"}
            </Typography>
          </Stack>
        ),
        name: "Service",
        width: "120px",
        border: "unset",
        key: "SERVICE",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,

          // padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{
                // fontSize: "0.8rem",
                // fontWeight: "500",
                padding: "0 0.5rem"
              }}
              marginLeft="5px"
            >
              {row?.node?.totalGarments || 0}
            </Typography>
          </Stack>
        ),
        name: "Total Garments",
        width: "120px",
        border: "unset",
        // key: "date",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,

          // padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      },
      {
        formatter: (row, index): React.ReactNode => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <IconButton
              onClick={() => {
                // Open the log modal with the order number
                setOpenDialog({
                  enable: true,
                  dialog: "logDialog",
                  onSubmit: handleClose,
                  onClose: handleClose,
                  data: row?.node || "N/A"
                });
              }}
            >
              <Eye size={20} color="#737373" />
            </IconButton>
          </Stack>
        ),
        name: "View Cancel Log",
        width: "120px",
        border: "unset",
        // key: "date",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
          fontSize: "0.8rem !important",
          fontWeight: "bold",
          background: theme.palette.grey[200],
          py: "1rem"
        },
        stylesBody: {
          border: `1px solid ${theme.palette.grey[200]}`,

          // padding: "0 !important",
          background: "rgba(249, 250, 251, 1)"
        }
      }
    ];
  }, []);

  return (
    <>
      <SummaryContainer
        summaryHeading="Cancel Order Summary"
        summaryRows={
          cancelOrderSummaryData?.cancelOrderSummary?.cancelOrderSummaryData ||
          []
        }
        summaryColumns={cancelSummaryDataColumn()}
        summaryActionButtons={cancelOrderSummaryActionsButtons}
        loading={cancelOrderSummaryLoading}
        listHeading="Cancel Order List"
        listRows={visibleRows}
        rowsPerPage={rowsPerPage}
        page={page}
        handleChangePage={handleChangePage}
        handleChangeRowsPerPage={handleChangeRowsPerPage}
        listLoading={ordersListDataLoading}
        listColumns={cancelOrderListColumn}
        listActionButtons={cancelOrderListActionsButtons}
        listTotalCount={ordersListData?.orders?.totalCount || 0}
        listRefetch={ordersListRefetch}
        handleListSortChange={handleListSortChange}
        sortOrder={sortOrder}
        sortOrderBy={sortOrderBy}
      />
      <CancelOrderActions
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        handleClose={handleClose}
      />
    </>
  );
};

export default CancelOrder;
