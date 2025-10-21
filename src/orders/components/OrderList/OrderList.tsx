import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableFooter from "@material-ui/core/TableFooter";
import TableRow from "@material-ui/core/TableRow";
import { CSSProperties } from "@material-ui/styles";
import Checkbox from "@saleor/components/Checkbox";
// import { DateTime } from "@saleor/components/Date";
import Money from "@saleor/components/Money";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
import StatusLabel from "@saleor/components/StatusLabel";
import TableCellHeader from "@saleor/components/TableCellHeader";
import TableHead from "@saleor/components/TableHead";
import TablePagination from "@saleor/components/TablePagination";
import { SHOW_PRINT_LABEL } from "@saleor/config";
import useTheme from "@saleor/hooks/useTheme";
import {
  maybe,
  renderCollection,
  transformOrderStatus,
  transformPaymentStatus
} from "@saleor/misc";
import { OrderListUrlSortField } from "@saleor/orders/urls";
import { ListActions, ListProps, SortPage } from "@saleor/types";
import { getArrowDirection } from "@saleor/utils/sort";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";

import { OrderList_orders_edges_node } from "../../types/OrderList";

const useStyles = makeStyles(
  theme => {
    const overflowing: CSSProperties = {
      overflow: "hidden",
      textOverflow: "ellipsis"
    };

    return {
      [theme.breakpoints.up("lg")]: {
        colCustomer: {
          width: 200
        },
        colDate: {
          width: 190
        },
        colSubscriptions: {
          width: 150
        },
        colFulfillment: {
          width: 240
        },
        colNumber: {
          width: 120
        },
        colPayment: {
          width: 160
        },
        colTotal: {
          width: 125
        }
      },
      colCustomer: overflowing,
      colDate: {},
      colSubscriptions: {
        // textTransform: "capitalize"
      },
      colFulfillment: overflowing,
      colNumber: {},
      colPayment: overflowing,
      colTotal: {
        textAlign: "right"
      },
      link: {
        cursor: "pointer"
      },
      darkSubscriptionsRow: {
        backgroundColor: "rgba(144, 238, 144, 0.2)"
      },
      lightSubscriptionsRow: {
        backgroundColor: "rgba(144, 238, 144, 0.4)"
      },
      sourceText: {
        padding: "0.45rem 0.75rem",
        border: `0px solid ${theme.palette.primary.main}`,
        borderRadius: "1rem",
        display: "inline",
        boxShadow: `0 0 1px 2px ${theme.palette.primary.main}`,
        color: `${theme.palette.primary.main}`,
        fontWeight: 600
      }
    };
  },
  { name: "OrderList" }
);

interface OrderListProps
  extends ListProps,
  ListActions,
  SortPage<OrderListUrlSortField> {
  orders: OrderList_orders_edges_node[];
  totalCount: number;
}

// const numberOfColumns = SHOW_PRINT_LABEL ? 9 : 7;
const numberOfColumns = 9;

export const OrderList: React.FC<OrderListProps> = props => {
  const {
    disabled,
    settings,
    orders,
    totalCount,
    pageInfo,
    onPreviousPage,
    onNextPage,
    onUpdateListSettings,
    onRowClick,
    onSort,
    sort,
    isChecked,
    selected,
    toggle,
    toggleAll,
    toolbar
  } = props;
  const classes = useStyles(props);
  const { isDark } = useTheme();

  const intl = useIntl();

  const orderList = orders
    ? orders.map(order => ({
      ...order,
      paymentStatus: transformPaymentStatus(order.paymentStatus, intl),
      status: transformOrderStatus(order.status, intl),
      source:
        order?.metadata?.find(item => item?.key === "source")?.value ||
        order?.privateMetadata?.find(item => item?.key === "appplatform")
          ?.value ||
        "web"
    }))
    : undefined;
console.log("orderlist" , orderList)
  const subscriptionsRowStyles = isDark
    ? classes.darkSubscriptionsRow
    : classes.lightSubscriptionsRow;

  const findOrderId = metadata => {
    const orderdata = metadata?.find(data => data.key === "order_id");
    return orderdata ? orderdata?.value : "-";
  };

  const getOrderPrice = order => {
    const currency = order?.tags?.find(x => x.name === "multicurrency_USA")
      ?.name
      ? "USD"
      : "INR";
    return <Money money={{ amount: order.total.gross.amount, currency }} />;
  };

  const getFormattedDate = (date: string) => {
    const formattedDate = new Date(date);
    const ye = new Intl.DateTimeFormat("en", { year: "numeric" }).format(
      formattedDate
    );
    const mo = new Intl.DateTimeFormat("en", { month: "short" }).format(
      formattedDate
    );
    const da = new Intl.DateTimeFormat("en", { day: "2-digit" }).format(
      formattedDate
    );
    // const hh = new Intl.DateTimeFormat("en", { hour: "numeric" })
    //   .format(formattedDate)
    //   .split(" ");
    // const mm = new Intl.DateTimeFormat("en", { minute: "2-digit" }).format(
    //   formattedDate
    // );
    return `${da}-${mo}-${ye}`;
    // ${hh[0]}:${mm} ${hh[1]}
  };

  const truncateString = (str, num) => {
    if (str.length > num) {
      return str.slice(0, num) + "...";
    } else {
      return str;
    }
  };

  return (
    <div className={classes.tableContainer}>
      <ResponsiveTable className={classes.table}>
        <TableFooter>
          <TableRow>
            <TablePagination
              colSpan={numberOfColumns}
              settings={settings}
              hasNextPage={pageInfo && !disabled ? pageInfo.hasNextPage : false}
              onNextPage={onNextPage}
              onUpdateListSettings={onUpdateListSettings}
              hasPreviousPage={
                pageInfo && !disabled ? pageInfo.hasPreviousPage : false
              }
              onPreviousPage={onPreviousPage}
              totalCount={totalCount}
              countName={totalCount && "Total Orders"}
            />
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
      <ResponsiveTable className={classes.table}>
        <TableHead
          toggleAll={toggleAll}
          toolbar={toolbar}
          selected={selected}
          // items={SHOW_PRINT_LABEL ? orderList : []}
          items={orderList}
          disabled={disabled}
          colSpan={numberOfColumns}
        >
          <TableCellHeader
            direction={
              sort.sort === OrderListUrlSortField.number
                ? getArrowDirection(sort.asc)
                : undefined
            }
            arrowPosition="right"
            onClick={() => onSort(OrderListUrlSortField.number)}
            className={classes.colNumber}
          >
            <FormattedMessage
              defaultMessage="No. of Order"
              id="number_of_orders"
            />
          </TableCellHeader>
          <TableCellHeader
            direction={
              sort.sort === OrderListUrlSortField.date
                ? getArrowDirection(sort.asc)
                : undefined
            }
            onClick={() => onSort(OrderListUrlSortField.date)}
            className={classes.colDate}
          >
            <FormattedMessage
              defaultMessage="Date"
              description="date when order was placed"
              id="date"
            />
          </TableCellHeader>

          <TableCellHeader
            direction={
              sort.sort === OrderListUrlSortField.customer
                ? getArrowDirection(sort.asc)
                : undefined
            }
            onClick={() => onSort(OrderListUrlSortField.customer)}
            className={classes.colCustomer}
          >
            <FormattedMessage
              defaultMessage="Customer"
              description="e-mail or full name"
              id="email_or_full_name"
            />
          </TableCellHeader>
          <TableCellHeader
            direction={
              sort.sort === OrderListUrlSortField.total
                ? getArrowDirection(sort.asc)
                : undefined
            }
            textAlign="right"
            onClick={() => onSort(OrderListUrlSortField.total)}
            className={classes.colTotal}
          >
            <FormattedMessage
              defaultMessage="Total"
              description="total order price"
              id="total_price"
            />
          </TableCellHeader>
          <TableCellHeader
            direction={
              sort.sort === OrderListUrlSortField.payment
                ? getArrowDirection(sort.asc)
                : undefined
            }
            onClick={() => onSort(OrderListUrlSortField.payment)}
            className={classes.colPayment}
          >
            <FormattedMessage
              defaultMessage="Payment"
              description="payment status"
              id="payment_status"
            />
          </TableCellHeader>
          <TableCellHeader
            direction={
              sort.sort === OrderListUrlSortField.fulfillment
                ? getArrowDirection(sort.asc)
                : undefined
            }
            onClick={() => onSort(OrderListUrlSortField.fulfillment)}
            className={classes.colFulfillment}
          >
            <FormattedMessage
              defaultMessage="Fulfillment status"
              id="fulfillment_status"
            />
          </TableCellHeader>

          <TableCellHeader className={classes.colFulfillment}>
            <FormattedMessage defaultMessage="AWB Number" id="awb_number" />
          </TableCellHeader>

          <TableCellHeader className={classes.colDate}>
            <FormattedMessage
              defaultMessage="Source"
              description="Why and Who Placed Order"
              id="source"
            />
          </TableCellHeader>
        </TableHead>
        <TableBody>
          {renderCollection(
            orderList,
            order => {
              let updatedStatus = order?.privateMetadata?.find(
                x => x.key === "shiprocket_status" || x.key === "status"
              )?.value;
              updatedStatus = updatedStatus ? updatedStatus : order?.metadata?.find(
                x => x.key === "shiprocket_status" || x.key === "status"
              )?.value;
              updatedStatus = updatedStatus ? updatedStatus : order?.status?.localized
              const isSelected = order ? isChecked(order.id) : false;

              const awbFulFill = order?.fulfillments[0]?.trackingNumber;
              const newAwb = awbFulFill?.split("|");
              const AWB = newAwb?.length > 0 ? `${newAwb[1]}` : "";
              const awbNumber =
                maybe(
                  () =>
                    order?.privateMetadata?.filter(
                      meta =>
                        meta.key === "bluedart_AWBNo" || meta.key === "awb"
                    ),
                  []
                ).length > 0 ? (
                  order?.privateMetadata?.filter(
                    meta => meta.key === "bluedart_AWBNo" || meta.key === "awb"
                  )[0].value
                ) : (
                  <span>none</span>
                );

              return (
                <TableRow
                  hover={!!order}
                  className={`${!!order ? classes.link : ""} 
                  ${maybe(() => order.source, "").toLowerCase() ===
                      "subscriptions"
                      ? subscriptionsRowStyles
                      : ""
                    }
                `}
                  onClick={order ? onRowClick(order.id) : undefined}
                  key={order ? order.id : "skeleton"}
                >
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={isSelected}
                      disabled={disabled}
                      disableClickPropagation
                      onChange={() => toggle(order.id)}
                    />
                  </TableCell>
                  <TableCell className={classes.colNumber}>
                    {maybe(() => findOrderId(order.metadata)) ? (
                      "#" + (findOrderId(order.metadata) === "-") ? (
                        order.number
                      ) : (
                        findOrderId(order.metadata)
                      )
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colDate}>
                    {maybe(() => order.created) ? (
                      // <DateTime date={order.created} />
                      getFormattedDate(order.created)
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>

                  <TableCell className={classes.colCustomer}>
                    {maybe(() => order.billingAddress) ? (
                      <>
                        {order.billingAddress.firstName}
                        &nbsp;
                        {order.billingAddress.lastName}
                      </>
                    ) : maybe(() => order.userEmail) !== undefined ? (
                      order.userEmail
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colTotal}>
                    {maybe(() => order.total.gross) ? (
                      // <Money money={order.total.gross} />
                      getOrderPrice(order)
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colPayment}>
                    {maybe(() => order.paymentStatus.status) !== undefined ? (
                      order.paymentStatus.status === null ? null : (
                        <StatusLabel
                          status={order.paymentStatus.status}
                          label={order.paymentStatus.localized}
                        />
                      )
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>

                  <TableCell className={classes.colFulfillment}>
                    {updatedStatus ? (
                      updatedStatus?.toUpperCase() === "NEW" ||
                        updatedStatus?.toUpperCase() === "CANCELLED" ? (
                        <StatusLabel status="error" label={updatedStatus} />
                      ) : (
                        <StatusLabel status="success" label={truncateString(updatedStatus, 20)} />
                      )
                    ) : (
                      "-"
                    )}
                  </TableCell>
                  <TableCell className={classes.colFulfillment}>
                    {awbNumber ? truncateString(awbNumber, 20) : <Skeleton />}
                  </TableCell>

                  <TableCell className={classes.colSubscriptions}>
                    {maybe(() => order.source) ? (
                      <p className={classes.sourceText}>{order.source}</p>
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                </TableRow>
              );
            },
            () => (
              <TableRow>
                <TableCell colSpan={numberOfColumns}>
                  <FormattedMessage
                    defaultMessage="No orders found"
                    id="no_orders_found"
                  />
                </TableCell>
              </TableRow>
            )
          )}
        </TableBody>
      </ResponsiveTable>
      <ResponsiveTable className={classes.table}>
        <TableFooter>
          <TableRow>
            <TablePagination
              colSpan={numberOfColumns}
              settings={settings}
              hasNextPage={pageInfo && !disabled ? pageInfo.hasNextPage : false}
              onNextPage={onNextPage}
              onUpdateListSettings={onUpdateListSettings}
              hasPreviousPage={
                pageInfo && !disabled ? pageInfo.hasPreviousPage : false
              }
              onPreviousPage={onPreviousPage}
              totalCount={totalCount}
              countName={totalCount && "Total Orders"}
            />
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
    </div>
  );
};
OrderList.displayName = "OrderList";
export default OrderList;
