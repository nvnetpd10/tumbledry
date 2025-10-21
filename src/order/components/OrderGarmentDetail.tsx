import React, { useEffect, useState } from "react";
import { useOrder } from "../queries";
import { useParams } from "react-router";
import DataTable from "@saleor/components/DataTable";
import { Checkbox, Stack, Tooltip, Typography } from "@mui/material";
import moment from "moment-timezone";
import { useTheme } from "@material-ui/core";
import {
  OrderLineAction,
  OrderLineStatusEnum,
  OrderStatus
} from "@saleor/types/globalTypes";
import {
  ArrowCounterClockwise,
  ArrowUUpLeft,
  CheckFat,
  QrCode
} from "@phosphor-icons/react";
import OrderReturnOrderDialog from "./OrderReturnOrderDialog";
import OrderMarkAsCompleteDialog from "./OrderMarkAsCompleteDialog";
import TableSkeleton from "@saleor/components/TableSkeleton";
import NoResultsFoundBox from "@saleor/components/NoResultsFoundBox";
import OrderQrTicketDialog from "./OrderQrTicketDialog";
import OrderManagementBulkActionDialog from "./OrderManagementBulkActionDialog";
export interface OrderLinePrototype {
  productName: string;
  barcode: string;
  customer: string;
  deliveryDate: string;
  statusDisplay: string;
  pickupDate: string;
  readyOn: string;
  service: string;
  actions: string[];
  garmentCount: string;
  quantity: number;
}

export const OrderGarmentDetail = ({
  bulkOrderLineStatusUpdate,
  ordersSelected,
  setOrdersSelected,
  handleLineClick
}) => {
  const { id: orderId } = useParams();
  const [errorFound, setErrorFound] = React.useState(false);
  const theme = useTheme();
  const [returnDialog, setReturnDialog] = React.useState(false);
  const [
    isInvalidActionDialogOpen,
    setIsInvalidActionDialogOpen
  ] = React.useState(false);
  const [returnItem, setReturnItem] = useState(null);
  const [qrDialogOpen, setQrDialogOpen] = useState(false);
  const [markLoading, setMarkLoading] = useState(false);
  const [markedDialogOpen, setMarkedDialogOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [selectedLines, setSelectedLines] = React.useState([]);
  // const [ordersSelected, setOrdersSelected] = useState<[]>([]);
  const [page, setPage] = useState(0);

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

  const {
    data: orderData,
    loading: orderDataLoading,
    error: orderDataError,
    refetch: orderDataRefetch
  } = useOrder({
    displayLoader: true,
    variables: {
      id: [orderId]
    },
    skip: !orderId,
    onCompleted: data => {
      if (!data.order[0]) {
        setErrorFound(true);
      }
    },
    onError: err => {
      console.error(err);
      setErrorFound(true);
    }
  });

  const orderLine = orderData?.order[0]?.lines;
  const orderDetail = orderData?.order[0];

  function toTitleCase(str: string): string {
    return str
      .replace(/_/g, " ") // replace underscores with spaces
      .toLowerCase()
      .replace(/\b\w/g, char => char.toUpperCase()); // capitalize each word
  }

  //  const handleLineClick = (
  //       event: React.MouseEvent,
  //       parentId: any,
  //       lineId: any,
  //       lineStatus: any
  //     ) => {
  //       event.stopPropagation();

  //       const newSelected = [...ordersSelected];
  //       const parentIdx = newSelected.findIndex(
  //         item => item?.id === parentId
  //       );
  //       const index = newSelected[parentIdx]?.lineIds?.findIndex(
  //         line => line.id === lineId
  //       );
  //       if (index > -1) {
  //         newSelected[parentIdx]?.lineIds?.splice(index, 1);
  //         if (newSelected[parentIdx]?.lineIds?.length === 0) {
  //           newSelected.splice(parentIdx, 1);
  //         }
  //       } else {
  //         if (!newSelected[parentIdx]) {
  //           newSelected.push({
  //             orderId: parentId,
  //             lineIds: [{ id: lineId, status: lineStatus }]
  //           });
  //         }
  //         newSelected[parentIdx]?.lineIds?.push({
  //           id: lineId,
  //           status: lineStatus
  //         });
  //       }
  //       selectOrders(newSelected);
  //     };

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

  const expandedSubColumns = [
    {
      formatter: (orderLine): React.ReactNode => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Checkbox
            color="primary"
            checked={selectedLines.includes(orderLine?.id)}
            onChange={event => {
              event.stopPropagation();
              if (event.target.checked) {
                setSelectedLines(prev => [...prev, orderLine?.id]);
              } else {
                setSelectedLines(prev =>
                  prev?.filter(id => id !== orderLine?.id)
                );
              }
              handleLineClick(
                event,
                orderDetail?.id,
                orderLine?.id,
                orderLine?.status
              );
            }}
            sx={{
              "& .MuiSvgIcon-root": {
                color: "rgba(102, 112, 133, 1)" // light gray
              },
              "&.Mui-checked .MuiSvgIcon-root": {
                color: theme.palette.primary.main
              }
            }}
          />
        </Stack>
      ),
      name: (
        <Checkbox
          color="primary"
          checked={selectedLines?.length === orderLine?.length}
          onChange={event => {
            if (event.target.checked) {
              setSelectedLines(orderLine.map(line => line.id));
            } else {
              setSelectedLines([]);
            }
            handleLineClick(
              event,
              orderDetail?.id,
              orderLine?.id,
              orderLine?.status
            );
          }}
          sx={{
            "& .MuiSvgIcon-root": {
              // Unchecked state icon color (border)
              color: "rgba(102, 112, 133, 1)" // light gray
            },
            "&.Mui-checked .MuiSvgIcon-root": {
              // Checked state icon color (border and fill)
              color: theme.palette.primary.main
            }
          }}
        />
      ),
      width: "50px",
      //   border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        // border: "1.5px solid rgba(220, 223, 228, 1)",
        textAlign: "center !important",
        // fontSize: "0.688rem !important",
        padding: "0px !important",
        background: "#F6F6F6"
      },
      stylesBody: {
        // border: "1.5px solid rgba(220, 223, 228, 1)",
        background: "rgba(249, 250, 251, 1)",
        border: `1px solid ${theme.palette.grey[200]}`
      }
    },
    {
      formatter: (orderLine: OrderLinePrototype): React.ReactElement => (
        <Typography variant="body2" sx={{ fontSize: "14px" }}>
          {orderLine?.productName || "NA"}
        </Typography>
      ),
      name: "Garment Name",
      key: "garmentName",
      width: "120px",
      stylesHead: {
        fontSize: "0.8rem !important",
        fontWeight: "bold",
        background: "#F6F6F6",
        py: "1rem"
      },
      stylesBody: {
        border: `1px solid ${theme.palette.grey[200]}`,
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (garment: OrderLinePrototype): React.ReactElement => (
        <Typography variant="body2" sx={{ fontSize: "14px" }}>
          {/* {garment?.barcode} */}
          {"TS-1234567"}
        </Typography>
      ),
      name: "Barcode",
      width: "120px",
      stylesHead: {
        fontSize: "0.8rem !important",
        fontWeight: "bold",
        background: "#F6F6F6",
        py: "1rem"
      },
      stylesBody: {
        border: `1px solid ${theme.palette.grey[200]}`,
        background: "rgba(249, 250, 251, 1)"
      }
      // key: "barcode"
    },
    {
      formatter: (orderLine: OrderLinePrototype): React.ReactElement => (
        <Typography variant="body2" sx={{ fontSize: "14px" }}>
          {orderDetail?.user?.firstName || orderDetail?.user?.lastName
            ? `${orderDetail?.user?.firstName || ""} ${orderDetail?.user
                ?.lastName || ""}`.trim()
            : "NA"}
        </Typography>
      ),
      name: "Customer",
      key: "customerName",
      width: "120px",
      stylesHead: {
        fontSize: "0.8rem !important",
        fontWeight: "bold",
        background: "#F6F6F6",
        py: "1rem"
      },
      stylesBody: {
        border: `1px solid ${theme.palette.grey[200]}`,
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (orderLine: OrderLinePrototype, row): React.ReactElement => (
        <Typography variant="body2" sx={{ fontSize: "14px" }}>
          {orderLine?.deliveryDate && moment(orderLine.deliveryDate).isValid()
            ? moment(orderLine.deliveryDate).format("DD/MM/YY")
            : "NA"}
        </Typography>
      ),
      name: "Due Date",
      key: "dueDate",
      width: "120px",
      stylesHead: {
        fontSize: "0.8rem !important",
        fontWeight: "bold",
        background: "#F6F6F6",
        py: "1rem"
      },
      stylesBody: {
        border: `1px solid ${theme.palette.grey[200]}`,
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (orderLine, index): React.ReactNode => {
        const STATUS_STYLES = {
          [OrderStatus.PARTIALLY_DELIVERED]: {
            border: "1px solid lightgreen",
            background: "#E0FAE2"
          },
          [OrderStatus.AT_WORKSHOP]: {
            border: "1px solid #CC8725",
            background: "#FEF7ED"
          },
          [OrderStatus.IN_PROCESS]: {
            border: "1px solid #CC8725",
            background: "#FEF7ED"
          },
          [OrderStatus.READY]: {
            border: "1px solid #2782C9",
            background: "#EFF8FF"
          },
          [OrderStatus.PARTIALLY_READY]: {
            border: "1px solid #2782C9",
            background: "#EFF8FF"
          },
          [OrderStatus.DELIVERED]: {
            border: "1px solid #23C15B",
            background: "#EFFDF4"
          },
          [OrderStatus.CANCELED]: {
            border: "1px solid #B93A1E",
            background: "#FEF0ED"
          }
        };
        const { border = "2px solid green", background = "transparent" } =
          STATUS_STYLES[orderLine?.status] || {};
        return (
          <Stack
            direction="row"
            minWidth={"7rem"}
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center", px: 2 }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.8rem",
                fontWeight: "600",
                padding: "0 0.5rem",
                fontFamily: "Poppins",
                p: "6px 10px",
                border,
                width: "100%",
                background,
                borderRadius: "10px",
                textWrap: "nowrap"
              }}
              marginLeft="5px"
            >
              {toTitleCase(orderLine?.statusDisplay || "NA")}
            </Typography>
          </Stack>
        );
      },
      name: "Garment Status",
      width: "150px",
      // key: "date",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        fontSize: "0.8rem !important",
        fontWeight: "bold",
        // paddingTop: "20px !important",
        // paddingBottom: "20px !important",
        background: "#F6F6F6"
      },
      stylesBody: {
        border: `1px solid ${theme.palette.grey[200]}`,
        // padding: "0 !important",
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (orderLine: OrderLinePrototype, row): React.ReactElement => (
        <Typography variant="body2" sx={{ fontSize: "14px" }}>
          {orderDetail?.created && moment(orderDetail.created).isValid()
            ? moment(orderDetail.created).format("DD/MM/YY")
            : "NA"}
        </Typography>
      ),
      name: "Order Date",
      key: "orderDate",
      width: "120px",
      stylesHead: {
        fontSize: "0.8rem !important",
        fontWeight: "bold",
        background: "#F6F6F6",
        py: "1rem"
      },
      stylesBody: {
        border: `1px solid ${theme.palette.grey[200]}`,
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (garment: OrderLinePrototype, row): React.ReactElement => (
        <Typography variant="body2" sx={{ fontSize: "14px" }}>
          {orderLine?.readyOn && moment(orderLine.readyOn).isValid()
            ? moment(orderLine.readyOn).format("DD/MM/YY")
            : "NA"}
        </Typography>
      ),
      name: "Ready On",
      key: "readyOn",
      width: "120px",
      stylesHead: {
        fontSize: "0.8rem !important",
        fontWeight: "bold",
        background: "#F6F6F6",
        py: "1rem"
      },
      stylesBody: {
        border: `1px solid ${theme.palette.grey[200]}`,
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (garment: OrderLinePrototype, row): React.ReactElement => (
        <Typography variant="body2" sx={{ fontSize: "14px" }}>
          {orderDetail?.service.name || "NA"}
        </Typography>
      ),
      name: "Service",
      key: "service",
      width: "120px",
      stylesHead: {
        fontSize: "0.8rem !important",
        fontWeight: "bold",
        background: "#F6F6F6",
        py: "1rem"
      },
      stylesBody: {
        border: `1px solid ${theme.palette.grey[200]}`,
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (
        orderLine: OrderLinePrototype,
        row: OrderLinePrototype
      ): React.ReactElement => (
        <Stack direction="row" spacing={2}>
          {orderLine?.actions?.includes(OrderLineAction.MARK_AS_READY) && (
            <Tooltip title="mark as complete">
              <CheckFat
                style={{ cursor: "pointer" }}
                size={20}
                onClick={async () => {
                  setMarkLoading(true);
                  setMarkedDialogOpen(true);
                  try {
                    await bulkOrderLineStatusUpdate({
                      variables: {
                        reason: "Marked as complete",
                        ids: [orderLine?.id],
                        status: OrderLineStatusEnum.READY
                      }
                    });
                  } finally {
                    orderDataRefetch();
                    setMarkLoading(false);
                  }
                }}
              />
            </Tooltip>
          )}
          {orderLine?.actions?.includes(OrderLineAction.RETURN) && (
            <Tooltip title="return">
              <ArrowCounterClockwise
                size={20}
                color="black"
                style={{ cursor: "pointer" }}
                onClick={() => handleReturnDialogOpen(orderLine)}
              />
            </Tooltip>
          )}
          {orderLine?.actions?.includes(OrderLineAction.GENERATE_QR_TAG) && (
            <Tooltip title="Generate Qr">
              <QrCode
                size={20}
                color="black"
                style={{ cursor: "pointer" }}
                onClick={() => {
                  setQrDialogOpen(true);
                  setSelectedRow({ orderLine, parentOrder: orderData });
                }}
              />
            </Tooltip>
          )}
        </Stack>
      ),
      name: "Actions",
      width: "150px",
      stylesHead: {
        fontSize: "0.8rem !important",
        fontWeight: "bold",
        background: "#F6F6F6",
        py: "1rem"
      },
      stylesBody: {
        border: `1px solid ${theme.palette.grey[200]}`,
        background: "rgba(249, 250, 251, 1)"
      }
    },
    {
      formatter: (orderLine: OrderLinePrototype): React.ReactElement => (
        <Typography variant="body2" sx={{ fontSize: "14px" }}>
          {orderLine?.quantity != null && orderDetail?.totalGarments != null
            ? `${orderLine.quantity}/${orderDetail.totalGarments}`
            : "NA"}
        </Typography>
      ),
      name: "Garment Count",
      key: "garcountCount",
      width: "120px",
      stylesHead: {
        fontSize: "0.8rem !important",
        fontWeight: "bold",
        background: "#F6F6F6",
        py: "1rem"
      },
      stylesBody: {
        border: `1px solid ${theme.palette.grey[200]}`,
        background: "rgba(249, 250, 251, 1)"
      }
    }

    // {
    //   formatter: (garment: OrderLinePrototype): React.ReactElement => (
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
  ];

  const handleReturnDialogOpen = orderLine => {
    if (
      orderLine.status == OrderLineStatusEnum.AT_WORKSHOP ||
      orderLine.status == OrderLineStatusEnum.IN_PROCESS
    ) {
      setReturnDialog(true);
    } else {
      setIsInvalidActionDialogOpen(true);
    }
    setReturnItem(orderLine);
  };

  const handleClose = () => {
    setReturnDialog(false);
    setMarkedDialogOpen(false);
    setQrDialogOpen(false);
  };

  return (
    <>
      {orderDataLoading ? (
        <TableSkeleton rows={5} columns={6} />
      ) : orderLine?.length === 0 ? (
        <NoResultsFoundBox message="No Data Found" noSubtitle />
      ) : (
        <DataTable
          sx={{ borderRadius: "20px" }}
          rows={orderLine}
          columns={expandedSubColumns}
          newTable
          //   sortOrder={sortOrder}
          //   sortOrderBy={sortOrderBy}
          //   handleSortChange={handleListSortChange}
        />
      )}
      <OrderReturnOrderDialog
        open={returnDialog}
        close={handleClose}
        orderLines={[
          {
            orderId: orderDetail?.id,
            orderStatus: orderDetail?.status,
            lineDetail: returnItem
          }
        ]}
        bulkOrderLineStatusUpdate={bulkOrderLineStatusUpdate}
      />
      <OrderMarkAsCompleteDialog
        open={markedDialogOpen}
        handleClose={handleClose}
        loading={markLoading}
      />
      <OrderQrTicketDialog
        selectedRow={selectedRow}
        open={qrDialogOpen}
        handleClose={handleClose}
        parentOrderData={{
          number: selectedRow?.parentOrder?.order[0].number,
          user: selectedRow?.parentOrder?.order[0].user,
          service: selectedRow?.parentOrder?.order[0].service,
          created: selectedRow?.parentOrder?.order[0].created,
          deliveryDate: selectedRow?.parentOrder?.order[0].deliveryDate
        }}
      />
      <OrderManagementBulkActionDialog
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        handleClose={handleBulkDialogClose}
        refetch={orderDataRefetch}
        setOrdersSelected={setOrdersSelected}
        setPage={setPage}
      />
    </>
  );
};
