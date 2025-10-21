import { useTheme } from "@material-ui/core";
import { Stack, Typography } from "@mui/material";
import { Plus } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomMonthPicker from "@saleor/components/CustomMonthPicker/CustomMonthPicker";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import useUser from "@saleor/hooks/useUser";
import { useOrdersList } from "@saleor/order/queries";
import { DateRange } from "materialui-daterange-picker";
import moment, { Moment } from "moment";
import { OrderSortField } from "@saleor/types/globalTypes";
import React, { FC, useState, Dispatch, SetStateAction } from "react";
import { OrderDirection } from "@saleor/types/globalTypes";

import ExportUnprocessedOrder from "../components/ExportUnprocessedOrder";
import SummaryContainer from "../components/SummaryContainer";
import { useUnprocessedOrders } from "../queries";
import useNotifier from "@saleor/hooks/useNotifier";

interface UnprocessedReturnSummaryTypes {
  totalOrdersCreated: string;
  totalOrdersCreatedValue: string;
  totalUnprocessedGarmentsReturned: string;
  numberOfOrdersUnprocessedReturned: string;
  unprocessedReturnedGarmentsValue: string;
}

interface UnprocessedReturnListTypes {
  orderNumber: string;
  totalGarments: string;
  totalGarmentsReturned: string;
  reasonOfReturn: string;
  service: string;
  returnedBy: string;
}

interface UnprocessedReturnProps {
  selectedMonth: moment.Moment | null;
  setSelectedMonth: Dispatch<SetStateAction<moment.Moment | null>>;
}

const UnprocessedReturn: FC<UnprocessedReturnProps> = ({
  selectedMonth,
  setSelectedMonth
}) => {
  // const [dateRange, setDateRange] = useState<DateRange>({});
  const theme = useTheme();
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(0);
  const [sortOrder, setSortOrder] = React.useState<"asc" | "desc">("asc");
  const [sortOrderBy, setSortOrderBy] = React.useState<string | null>(null);
  const notify = useNotifier();
  const columns = [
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
    //   name: "Order Return Date",
    //   width: "160px",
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
      formatter: (row: UnprocessedReturnSummaryTypes): React.JSX.Element => (
        <Stack spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "#000000",
              lineHeight: 1.5,
              textAlign: "center"
            }}
            marginLeft="5px"
          >
            {row?.totalOrdersCreated}
          </Typography>
        </Stack>
      ),
      name: "Total Orders Created",
      width: "165px",
      align: "center",
      stylesBody: {
        borderWidth: "1px, 0px, 0px, 0px",
        borderStyle: "solid",
        borderColor: "rgba(235, 237, 243, 1)"
      },
      stylesHead: {
        background: theme.palette.grey[200],
        fontSize: "14px",
        color: "#000000",
        lineHeight: 1.5
      }
    },
    {
      formatter: (row: UnprocessedReturnSummaryTypes): React.JSX.Element => (
        <Stack spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "#000000",
              lineHeight: 1.5,
              textAlign: "center"
            }}
            marginLeft="5px"
          >
            {row?.totalOrdersCreatedValue}
          </Typography>
        </Stack>
      ),
      name: "Total Orders Created Value",
      width: "220px",
      align: "center",
      stylesBody: {
        borderWidth: "1px, 1px, 0px, 0px",
        borderStyle: "solid",
        borderColor: "rgba(235, 237, 243, 1)"
      },
      stylesHead: {
        background: theme.palette.grey[200],
        fontSize: "14px",
        color: "#000000",
        lineHeight: 1.5
      }
    },
    {
      formatter: (row: UnprocessedReturnSummaryTypes): React.JSX.Element => (
        <Stack spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "#000000",
              lineHeight: 1.5,
              textAlign: "center"
            }}
            marginLeft="5px"
          >
            {row?.totalUnprocessedGarmentsReturned}
          </Typography>
        </Stack>
      ),
      name: "Total Unprocessed Garments Returned",
      width: "290px",
      align: "center",
      stylesBody: {
        borderWidth: "1px, 1px, 0px, 0px",
        borderStyle: "solid",
        borderColor: "rgba(235, 237, 243, 1)"
      },
      stylesHead: {
        background: theme.palette.grey[200],
        fontSize: "14px",
        color: "#000000",
        lineHeight: 1.5
      }
    },
    {
      formatter: (row: UnprocessedReturnSummaryTypes): React.JSX.Element => (
        <Stack spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "#000000",
              lineHeight: 1.5,
              textAlign: "center"
            }}
            marginLeft="5px"
          >
            {row?.numberOfOrdersUnprocessedReturned}
          </Typography>
        </Stack>
      ),
      name: "No. Of Orders Unprocessed Returned",
      width: "290px",
      align: "center",
      stylesBody: {
        borderWidth: "1px, 1px, 0px, 0px",
        borderStyle: "solid",
        borderColor: "rgba(235, 237, 243, 1)"
      },
      stylesHead: {
        background: theme.palette.grey[200],
        fontSize: "14px",
        color: "#000000",
        lineHeight: 1.5
      }
    },
    {
      formatter: (row: UnprocessedReturnSummaryTypes): React.JSX.Element => (
        <Stack spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "#000000",
              lineHeight: 1.5,
              textAlign: "center"
            }}
            marginLeft="5px"
          >
            {row?.unprocessedReturnedGarmentsValue}
          </Typography>
        </Stack>
      ),
      name: "Unprocessed Returned Garments Value",
      width: "290px",
      align: "center",
      stylesBody: {
        borderWidth: "1px, 1px, 0px, 0px",
        borderStyle: "solid",
        borderColor: "rgba(235, 237, 243, 1)"
      },
      stylesHead: {
        background: theme.palette.grey[200],
        fontSize: "14px",
        color: "#000000",
        lineHeight: 1.5
      }
    }
  ];

  const columns2 = [
    {
      formatter: (row): React.ReactNode => (
        <Stack
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              // fontSize: "0.9rem",
              // fontWeight: "900",
              padding: "0 0.5rem",
              textAlign: "center"
            }}
            marginLeft="5px"
          >
            {row?.node?.created && moment(row.node.created).isValid()
              ? moment(row.node.created).format("DD-MM-YYYY")
              : "N/A"}
          </Typography>
        </Stack>
      ),
      name: "Order Creation Date",
      width: "160px",
      key: "CREATION_DATE",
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
      formatter: (row: UnprocessedReturnListTypes): React.JSX.Element => (
        <Stack spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "#000000",
              lineHeight: 1.5,
              textAlign: "center"
            }}
            marginLeft="5px"
          >
            {row?.node?.number || "N/A"}
          </Typography>
        </Stack>
      ),
      name: "Order No.",
      width: "130px",
      align: "center",
      stylesBody: {
        borderWidth: "1px, 0px, 0px, 0px",
        borderStyle: "solid",
        borderColor: "rgba(235, 237, 243, 1)"
      },
      stylesHead: {
        background: theme.palette.grey[200],
        fontSize: "14px",
        color: "#000000",
        lineHeight: 1.5
      }
    },
    {
      formatter: (row: UnprocessedReturnListTypes): React.JSX.Element => (
        <Stack spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "#000000",
              lineHeight: 1.5,
              textAlign: "center"
            }}
            marginLeft="5px"
          >
            {row?.node?.totalGarments || 0}
          </Typography>
        </Stack>
      ),
      name: "Total Garments",
      width: "130px",
      align: "center",
      stylesBody: {
        borderWidth: "1px, 1px, 0px, 0px",
        borderStyle: "solid",
        borderColor: "rgba(235, 237, 243, 1)"
      },
      stylesHead: {
        background: theme.palette.grey[200],
        fontSize: "14px",
        color: "#000000",
        lineHeight: 1.5
      }
    },
    {
      formatter: (row: UnprocessedReturnListTypes): React.JSX.Element => (
        <Stack spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "#000000",
              lineHeight: 1.5,
              textAlign: "center"
            }}
            marginLeft="5px"
          >
            {row?.node?.lines?.length || 0}
          </Typography>
        </Stack>
      ),
      name: "Total Garments Returned",
      width: "200px",
      align: "center",
      stylesBody: {
        borderWidth: "1px, 1px, 0px, 0px",
        borderStyle: "solid",
        borderColor: "rgba(235, 237, 243, 1)"
      },
      stylesHead: {
        background: theme.palette.grey[200],
        fontSize: "14px",
        color: "#000000",
        lineHeight: 1.5
      }
    },
    // {
    //   formatter: (row: UnprocessedReturnListTypes): React.JSX.Element => (
    //     <Stack spacing={2} sx={{ alignItems: "center" }}>
    //       <Typography
    //         variant="body2"
    //         sx={{
    //           fontSize: "14px",
    //           fontWeight: 400,
    //           color: "#000000",
    //           lineHeight: 1.5,
    //           textAlign: "center"
    //         }}
    //         marginLeft="5px"
    //       >
    //         {row?.node.returnedGarments?.edges?.[0]?.node?.reason ?? "-"}
    //       </Typography>
    //     </Stack>
    //   ),
    //   name: "Reason Of Return",
    //   width: "150px",
    //   align: "center",
    //   stylesBody: {
    //     borderWidth: "1px, 1px, 0px, 0px",
    //     borderStyle: "solid",
    //     borderColor: "rgba(235, 237, 243, 1)"
    //   },
    //   stylesHead: {
    //     background: theme.palette.grey[200],
    //     fontSize: "14px",
    //     color: "#000000",
    //     lineHeight: 1.5
    //   }
    // },
    {
      formatter: (row: UnprocessedReturnListTypes): React.JSX.Element => (
        <Stack spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "#000000",
              lineHeight: 1.5,
              textAlign: "center"
            }}
            marginLeft="5px"
          >
            {row?.node.service.name ?? "N/A"}
          </Typography>
        </Stack>
      ),
      name: "Service",
      width: "100px",
      key: "SERVICE",
      align: "center",
      stylesBody: {
        borderWidth: "1px, 1px, 0px, 0px",
        borderStyle: "solid",
        borderColor: "rgba(235, 237, 243, 1)"
      },
      stylesHead: {
        background: theme.palette.grey[200],
        fontSize: "14px",
        color: "#000000",
        lineHeight: 1.5
      }
    },
    {
      formatter: (row: UnprocessedReturnListTypes): React.JSX.Element => (
        <Stack spacing={2} sx={{ alignItems: "center" }}>
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "#000000",
              lineHeight: 1.5,
              textAlign: "center"
            }}
            marginLeft="5px"
          >
            {[
              row?.node.returnedGarments?.edges?.[0]?.node?.returnedBy
                ?.firstName,
              row?.node.returnedGarments?.edges?.[0]?.node?.returnedBy?.lastName
            ]
              .filter(Boolean)
              .join(" ") || "N/A"}
          </Typography>
        </Stack>
      ),
      name: "Returned By",
      width: "150px",
      align: "center",
      stylesBody: {
        borderWidth: "1px, 1px, 0px, 0px",
        borderStyle: "solid",
        borderColor: "rgba(235, 237, 243, 1)"
      },
      stylesHead: {
        background: theme.palette.grey[200],
        fontSize: "14px",
        color: "#000000",
        lineHeight: 1.5
      }
    }
  ];

  const [datePickerView, setDatePickerView] = useState("month");

  const { store } = useUser();

  const {
    data: unprocessedOrderData,
    loading: unprocessedOrderDataLoading,
    refetch: unprocessedOrderSummaryRefetch
  } = useUnprocessedOrders({
    variables: {
      storeId: store?.id,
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
    onCompleted: data => {
      // console.log({unprocessedOrderData: data});
    }
  });

  const {
    data: unprocessedOrderListData,
    loading: unprocessedOrderListLoading,
    loadMore: loadMoreUnprocessedOrders,
    refetch: ordersListRefetch
  } = useOrdersList({
    variables: {
      first: rowsPerPage,
      filter: {
        store: store?.id,
        havingUnprocessedLines: true,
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
    // onCompleted: data => {
    //   console.log({ unprocessedOrderData: data });
    // },
    onError: error => {
      console.error("Error Fetching Unprocessed Orders", error);
      notify({
        status: "error",
        text: "Failed to fetch unprocessed orders. Please try again."
      });
    }
  });

  React.useEffect(() => {
    setPage(0);
    setRowsPerPage(10);
    ordersListRefetch();
    unprocessedOrderSummaryRefetch();
  }, [store?.id]);

  React.useEffect(() => {
    setPage(0);
  }, [rowsPerPage]);

  const UnprocessedReturnSummaryRows =
    unprocessedOrderData?.unprocessedOrderSummary?.unprocessedOrderSummaryData
      ?.map((item: any) => {
        return {
          dateField: item.dateField,
          totalOrdersCreated: item.orderCount?.toString() ?? "-",
          totalOrdersCreatedValue:
            item.totalValue !== undefined ? `Rs ${item.totalValue}` : "-",
          totalUnprocessedGarmentsReturned:
            item.unprocessedGarmentCount?.toString() ?? "-",
          numberOfOrdersUnprocessedReturned:
            item.unprocessedOrderCount?.toString() ?? "-",
          unprocessedReturnedGarmentsValue:
            item.unprocessedGarmentValue !== undefined
              ? `Rs ${item.unprocessedGarmentValue}`
              : "-"
        };
      })
      .filter(Boolean) ?? [];

  const UnprocessedReturnListRows =
    unprocessedOrderListData?.orders?.edges?.map((edge: any) => {
      const node = edge.node;
      return {
        orderNumber: node.number ?? "-",
        totalGarments: node.totalGarments?.toString() ?? "-",
        totalGarmentsReturned: node.lines?.length?.toString() ?? "-",
        reasonOfReturn: node.returnedGarments?.edges?.[0]?.node?.reason ?? "-",
        service: node.service?.name ?? "-",
        returnedBy:
          [
            node.returnedGarments?.edges?.[0]?.node?.returnedBy?.firstName,
            node.returnedGarments?.edges?.[0]?.node?.returnedBy?.lastName
          ]
            .filter(Boolean)
            .join(" ") || "-"
      };
    }) ?? [];

  const handleChangePage = (event: unknown, newPage: number) => {
    const currentPage = newPage + 1;
    const totalRows = currentPage * rowsPerPage;
    const pageInfo = unprocessedOrderListData.orders?.pageInfo;
    if (
      totalRows > unprocessedOrderListData.orders?.edges?.length &&
      pageInfo?.hasNextPage
    ) {
      loadMoreUnprocessedOrders(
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

  const visibleRows = React.useMemo(
    () =>
      [...(unprocessedOrderListData?.orders?.edges || [])].slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
      ),
    [page, rowsPerPage, unprocessedOrderListLoading]
  );

  const unprocessedReturnListActionsButtons = (
    <>
      <ExportUnprocessedOrder selectedMonth={selectedMonth} />
    </>
  );

  const handleMonthChange = newValue => {
    if (datePickerView === "month") {
      // Final month selected → trigger onChange
      setSelectedMonth(newValue);
    } else {
      // Store year selection temporarily
      // setSelectedMonth(newValue);
      return;
    }
  };

  const unprocessedReturnSummaryActionsButtons = (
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

  const handleListSortChange = (newSortOrder, newSortOrderBy) => {
    setSortOrder(newSortOrder);
    setSortOrderBy(newSortOrderBy);
    setPage(0);
  };

  return (
    <SummaryContainer
      summaryHeading="Unprocessed Return Summary"
      summaryRows={UnprocessedReturnSummaryRows}
      summaryColumns={columns}
      summaryActionButtons={unprocessedReturnSummaryActionsButtons}
      loading={unprocessedOrderDataLoading}
      listHeading="Unprocessed Return Order List"
      rowsPerPage={rowsPerPage}
      page={page}
      handleListSortChange={handleListSortChange}
      handleChangePage={handleChangePage}
      handleChangeRowsPerPage={handleChangeRowsPerPage}
      listLoading={unprocessedOrderListLoading}
      listColumns={columns2}
      listRows={visibleRows}
      listActionButtons={unprocessedReturnListActionsButtons}
      listTotalCount={unprocessedOrderListData?.orders?.totalCount || 0}
      sortOrder={sortOrder}
      sortOrderBy={sortOrderBy}
    />
  );
};

export default UnprocessedReturn;
