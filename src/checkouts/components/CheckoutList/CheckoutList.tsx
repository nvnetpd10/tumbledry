import { Button, Tooltip } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableFooter from "@material-ui/core/TableFooter";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import NoteIcon from "@material-ui/icons/Note";
import { CSSProperties } from "@material-ui/styles";
import { CheckoutListQuery_filterCheckouts_edges_node } from "@saleor/checkouts/types/CheckoutListQuery";
import { DateTime } from "@saleor/components/Date";
import Money from "@saleor/components/Money";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
import TableCellHeader from "@saleor/components/TableCellHeader";
import TablePagination from "@saleor/components/TablePagination";
import { getCustomerEmail } from "@saleor/customers/components/CustomerList";
import { maybe, renderCollection } from "@saleor/misc";
import { ListProps } from "@saleor/types";
import React from "react";
import { FormattedMessage } from "react-intl";
const useStyles = makeStyles(
  theme => {
    const overflowing: CSSProperties = {
      overflow: "hidden",
      textOverflow: "ellipsis"
    };

    return {
      [theme.breakpoints.up("lg")]: {
        colDate: {},
        colEmail: {
          width: 280
        },
        colNote: {
          width: 75,
          padding: 0
        },
        colFulfillment: {
          width: 230
        },
        colName: {
          width: 220
        },
        colNumber: {
          width: 120
        },
        colPayment: {
          width: 220
        },
        colQuantity: {
          width: 120
        },
        colTotal: {}
      },
      colDate: {},
      colEmail: overflowing,
      colFulfillment: overflowing,
      colName: { overflowing },
      colNumber: {},
      colNote: {
        textAlign: "left"
      },
      colPayment: overflowing,
      colTotal: {
        textAlign: "right"
      },
      link: {
        cursor: "pointer"
      }
    };
  },
  { name: "CheckoutList" }
);

interface CheckoutListProps extends ListProps {
  checkouts: CheckoutListQuery_filterCheckouts_edges_node[];
}

const numberOfColumns = 7;

export const CheckoutList: React.FC<CheckoutListProps> = props => {
  const {
    checkouts,
    onRowClick,
    disabled,
    onNextPage,
    onPreviousPage,
    settings,
    pageInfo,
    onUpdateListSettings
  } = props;
  const classes = useStyles(props);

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
  // const intl = useIntl();

  //   const orderList = orders
  //     ? orders.map(order => ({
  //         ...order,
  //         paymentStatus: transformPaymentStatus(order.paymentStatus, intl),
  //         status: transformOrderStatus(order.status, intl)
  //       }))
  //     : undefined;

  //   const findOrderId = metadata => {
  //     const orderdata = metadata.find(data => data.key === "order_id");
  //     return orderdata ? orderdata?.value : "-";
  //   };
  // console.log("checkouts", checkouts);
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
            />
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
      <ResponsiveTable className={classes.table}>
        <TableHead>
          <TableCellHeader
            //   direction={
            //     sort.sort === OrderListUrlSortField.number
            //       ? getArrowDirection(sort.asc)
            //       : undefined
            //   }
            arrowPosition="right"
            //   onClick={() => onSort(OrderListUrlSortField.number)}
            className={classes.colEmail}
          >
            <FormattedMessage defaultMessage="Email" />
          </TableCellHeader>
          <TableCellHeader arrowPosition="right" className={classes.colNote}>
            <FormattedMessage defaultMessage="Note" />
          </TableCellHeader>
          <TableCellHeader
            //   direction={
            //     sort.sort === OrderListUrlSortField.date
            //       ? getArrowDirection(sort.asc)
            //       : undefined
            //   }
            //   onClick={() => onSort(OrderListUrlSortField.date)}
            className={classes.colDate}
          >
            <FormattedMessage
              defaultMessage="Number"
              description="Number with Checkout"
            />
          </TableCellHeader>
          <TableCellHeader
            //   direction={
            //     sort.sort === OrderListUrlSortField.customer
            //       ? getArrowDirection(sort.asc)
            //       : undefined
            //   }
            //   onClick={() => onSort(OrderListUrlSortField.customer)}
            className={classes.colName}
          >
            <FormattedMessage
              defaultMessage="Customer"
              description="e-mail or full name"
            />
          </TableCellHeader>
          <TableCellHeader
            //   direction={
            //     sort.sort === OrderListUrlSortField.payment
            //       ? getArrowDirection(sort.asc)
            //       : undefined
            //   }
            //   onClick={() => onSort(OrderListUrlSortField.payment)}
            className={classes.colQuantity}
          >
            <FormattedMessage
              defaultMessage="Quantity"
              description="total quantity"
            />
          </TableCellHeader>
          <TableCellHeader
            //   direction={
            //     sort.sort === OrderListUrlSortField.fulfillment
            //       ? getArrowDirection(sort.asc)
            //       : undefined
            //   }
            //   onClick={() => onSort(OrderListUrlSortField.fulfillment)}
            className={classes.colDate}
          >
            <FormattedMessage defaultMessage="Last Changed" />
          </TableCellHeader>
          <TableCellHeader
            //   direction={
            //     sort.sort === OrderListUrlSortField.date
            //       ? getArrowDirection(sort.asc)
            //       : undefined
            //   }
            //   onClick={() => onSort(OrderListUrlSortField.date)}
            className={classes.colDate}
          >
            <FormattedMessage
              defaultMessage="Date"
              description="date when checkout is created"
            />
          </TableCellHeader>
          <TableCellHeader
            //   direction={
            //     sort.sort === OrderListUrlSortField.total
            //       ? getArrowDirection(sort.asc)
            //       : undefined
            //   }
            textAlign="right"
            //   onClick={() => onSort(OrderListUrlSortField.total)}
            className={classes.colTotal}
          >
            <FormattedMessage
              defaultMessage="Total"
              description="total order price"
            />
          </TableCellHeader>
        </TableHead>
        <TableBody>
          {renderCollection(
            checkouts,
            checkout => {
              const event =
                checkout?.events?.length > 0 &&
                checkout?.events[checkout?.events.length - 1];
              return (
                <TableRow
                  hover={!!checkout}
                  className={!!checkout ? classes.link : undefined}
                  onClick={checkout ? onRowClick(checkout.token) : undefined}
                  key={checkout ? checkout.id : "skeleton"}
                >
                  <TableCell className={classes.colEmail}>
                    {maybe(() =>
                      checkout.email || getCustomerEmail(checkout.user) ? (
                        <>
                          {" "}
                          {checkout.email ||
                            getCustomerEmail(checkout.user)}{" "}
                        </>
                      ) : (
                        <Skeleton />
                      )
                    )}
                  </TableCell>
                  <TableCell className={classes.colNote}>
                    {/* {maybe(() =>
                    checkout.email || getCustomerEmail(checkout.user) ? (
                      <> {checkout.email || getCustomerEmail(checkout.user)} </>
                    ) : (
                      <Skeleton />
                    )
                  )} */}
                    {event && event?.user?.email ? (
                      <Tooltip title={event.user.email}>
                        <Button color="primary" variant="text">
                          <NoteIcon />
                        </Button>
                      </Tooltip>
                    ) : (
                      ""
                    )}
                  </TableCell>
                  <TableCell className={classes.colDate}>
                    {maybe(() => checkout.billingAddress.phone) ? (
                      <> {checkout.billingAddress.phone} </>
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colName}>
                    {maybe(() => checkout.billingAddress) ? (
                      <>
                        {checkout.billingAddress.firstName}
                        &nbsp;
                        {checkout.billingAddress.lastName}
                      </>
                    ) : maybe(() => checkout.user.email) !== undefined ? (
                      checkout.user.email
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colQuantity}>
                    {maybe(() => checkout.quantity) !== undefined ? (
                      <>{checkout.quantity} </>
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colDate}>
                    {maybe(() => checkout.lastChange) ? (
                      <DateTime date={checkout.lastChange} />
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colDate}>
                    {maybe(() => checkout.created) ? (
                      getFormattedDate(checkout.created)
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colTotal}>
                    {maybe(() => checkout.totalPrice.gross) ? (
                      <Money money={checkout.totalPrice.gross} />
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
                  <FormattedMessage defaultMessage="No orders found" />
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
            />
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
    </div>
  );
};
CheckoutList.displayName = "CheckoutList";
export default CheckoutList;
