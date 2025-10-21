import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableFooter from "@material-ui/core/TableFooter";
import TableRow from "@material-ui/core/TableRow";
import { DateTime } from "@saleor/components/Date";
import AddIcon from '@material-ui/icons/Add';
import RemoveIcon from '@material-ui/icons/Remove';
import { CheckoutListQuery_filterCheckouts_edges_node_user } from "@saleor/checkouts/types/CheckoutListQuery";
import Checkbox from "@saleor/components/Checkbox";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
import TableCellHeader from "@saleor/components/TableCellHeader";
import TableHead from "@saleor/components/TableHead";
import TablePagination from "@saleor/components/TablePagination";
import { CustomerAddresses_user } from "@saleor/customers/types/CustomerAddresses";
import { CustomerDetails_user } from "@saleor/customers/types/CustomerDetails";
import { StoreCreditListUrlSortField } from "@saleor/customers/urls";
import { getUserName, maybe, renderCollection } from "@saleor/misc";
import { OrderDetails_order_user } from "@saleor/orders/types/OrderDetails";
import { SearchCustomers_search_edges_node } from "@saleor/searches/types/SearchCustomers";
import { ListActions, ListProps, SortPage } from "@saleor/types";
import { getArrowDirection } from "@saleor/utils/sort";
import React from "react";
import { FormattedMessage } from "react-intl";

import { ListCustomers_customers_edges_node } from "../../types/ListCustomers";
import { StoreCreditWallet_wallet_logs, StoreCreditWallet_wallet_logs_edges_node } from "../../types/StoreCreditWallet";
import Typography from "@material-ui/core/Typography/Typography";
// import { customerPath } from "../../urls";

const useStyles = makeStyles(
  theme => ({
    [theme.breakpoints.up("lg")]: {
      colEmail: {},
      colName: {},
      colOrders: {
        width: 200
      },
      colOrders2: {
        // width: "200px",
        borderRadius: "50px",
        backgroundColor: "#98ff98",
        // padding: "5px",
        // textAlign: "center",
        display: "inline-flex",
        height: "22px",
        paddingTop: "1px",
        paddingLeft: "20px",
        paddingRight: "20px"
        // marginLeft: "46px",
        // marginTop: "20px"
      },
      colOrders3: {
        // width: "200px",
        borderRadius: "50px",
        backgroundColor: "#D3D3D3",
        // padding: "5px",
        // textAlign: "center",
        display: "inline-flex",
        height: "22px",
        paddingTop: "1px",
        paddingLeft: "20px",
        paddingRight: "20px"
        // marginLeft: "46px",
        // marginTop: "20px"
      }
    },
    colEmail: {
      textAlign: "center"
    },
    colOrderDate: {
      // width: 150
      textAlign: "center"
    },
    colOrderNo: {
      width: 175
    },
    colName: {
      paddingLeft: 0
    },
    addIcon: {
      height: "13px",
      margin: "-1px",
      marginRight: "1px",
      width: "15px"
    },
    subIcon: {
      height: "13px",
      margin: "-1px",
      marginRight: "1px",
      width: "15px",
      color: "#D72C0D"
    },
    colOrders: {
      textAlign: "center"
    },
    tableRow: {
      cursor: "pointer"
    }
  }),
  { name: "StoreCreditList" }
);

export interface StoreCreditListProps
  extends ListProps,
  ListActions,
  SortPage<StoreCreditListUrlSortField> {
  customers: StoreCreditWallet_wallet_logs_edges_node[];
  totalCount: number;
}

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
export const getStoreCreditEmail = (
  customer:
    | ListCustomers_customers_edges_node
    | CustomerDetails_user
    | SearchCustomers_search_edges_node
    | OrderDetails_order_user
    | CustomerAddresses_user
    | CheckoutListQuery_filterCheckouts_edges_node_user
) => {
  const email =
    customer && customer?.email?.includes("@example.com")
      ? customer.metadata &&
        customer.metadata.filter(meta => meta.key === "alt_email")[0]
        ? customer.metadata.filter(meta => meta.key === "alt_email")[0].value
        : customer?.email
      : customer?.email;

  return email;
};
export const getCustomerPhone = (
  customer:
    | ListCustomers_customers_edges_node
    | CustomerDetails_user
    | SearchCustomers_search_edges_node
    | OrderDetails_order_user
    | CustomerAddresses_user
    | CheckoutListQuery_filterCheckouts_edges_node_user
) => {
  const phone =
    customer && customer.phone.includes("")
      ? customer.metadata &&
        customer.metadata.filter(meta => meta.key === "alt_phone")[0]
        ? customer.metadata.filter(meta => meta.key === "alt_phone")[0].value
        : customer.phone
      : customer.phone;

  return phone;
};

export const getOrderDate = orders => {
  let date;
  if (orders.length) {
    return (date = new Date(orders[0].node.created).toLocaleDateString());
  } else {
    return (date = undefined);
  }
};
const numberOfColumns = 7;

const StoreCreditList: React.FC<StoreCreditListProps> = props => {
  const {
    settings,
    disabled,
    credits,
    totalCount,
    customers,
    pageInfo,
    onNextPage,
    onPreviousPage,
    onUpdateListSettings,
    onRowClick,
    onSort,
    toolbar,
    toggle,
    toggleAll,
    selected,
    sort,
    isChecked
  } = props;

  const classes = useStyles(props);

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
              countName={totalCount && "Total logs"}
            />
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
      <ResponsiveTable className={classes.table}>
        <TableHead
          colSpan={numberOfColumns}
          selected={selected}
          disabled={disabled}
          items={customers}
          toggleAll={toggleAll}
          toolbar={toolbar}
          checkFlag={true}
        >
          <TableCellHeader
            // direction={
            //   sort.sort === StoreCreditListUrlSortField.name
            //     ? getArrowDirection(sort.asc)
            //     : undefined
            // }
            arrowPosition="right"
            onClick={() => onSort(StoreCreditListUrlSortField.name)}
            className={classes.colName}
          >
            <FormattedMessage defaultMessage="Customer Name" />
          </TableCellHeader>
          <TableCellHeader
            // direction={
            //   sort.sort === StoreCreditListUrlSortField.email
            //     ? getArrowDirection(sort.asc)
            //     : undefined
            // }
            onClick={() => onSort(StoreCreditListUrlSortField.email)}
            textAlign="center"
            className={classes.colEmail}
          >
            <FormattedMessage defaultMessage="Source/Campaign" />
          </TableCellHeader>
          <TableCellHeader
            // direction={
            //   sort.sort === StoreCreditListUrlSortField.orders
            //     ? getArrowDirection(sort.asc)
            //     : undefined
            // }
            textAlign="center"
            onClick={() => onSort(StoreCreditListUrlSortField.orders)}
            className={[classes.colOrders, classes.colOrderDate]}
          >
            <FormattedMessage defaultMessage="Date" />
          </TableCellHeader>
          {/* <TableCellHeader textAlign="center" className={classes.colOrderDate}>
            <FormattedMessage defaultMessage="First Order" />
          </TableCellHeader> */}
          <TableCellHeader textAlign="center" className={classes.colOrderDate}>
            <FormattedMessage defaultMessage="Transaction Amount" />
          </TableCellHeader>
          <TableCellHeader textAlign="center" className={classes.colOrders}>
            <FormattedMessage defaultMessage="Current Balance" />
          </TableCellHeader>
          <TableCellHeader textAlign="center" className={classes.colOrders} >
            <FormattedMessage defaultMessage="Comment" />
          </TableCellHeader>
        </TableHead>
        <TableBody>
          {renderCollection(
            customers,
            // console.log("customer" , customers),
            customer => {
              // const isSelected = customer ? isChecked(customer.id) : false;
              // const firstOrder = customer?.firstPlacedOrder.edges;
              // const firstOrderDate = firstOrder && getOrderDate(firstOrder);
              // const lastOrder = customer?.orders.edges;
              // const isSubscribed = customer?.tags?.includes('membership');
              // const lastOrderDate = lastOrder && getOrderDate(lastOrder);
              // const locationInfo = lastOrder?.length
              //   ? lastOrder[0].node.shippingAddress
              //   : undefined;
              const name = customer?.wallet?.user?.firstName;
              const lifetimeBalance = customer?.wallet?.amount;
              const Bill = customer?.amount;
              const Reason = customer?.reason;
              const type = customer?.type;
              const source = customer?.source;

              return (
                <TableRow
                  className={!!customer ? classes.tableRow : undefined}
                  hover={!!customer}
                  // key={customer ? customer.id : "skeleton"}
                  selected={false}
                  onClick={customer ? onRowClick(customer?.wallet?.user?.id) : undefined}
                >
                  {/* <TableCell padding="checkbox">
                    <Checkbox
                      checked={false}
                      disabled={disabled}
                      disableClickPropagation
                    // onChange={() => toggle(customer.id)}
                    />
                  </TableCell> */}
                  <TableCell
                    className={classes.colName}
                    style={{ wordBreak: "break-word" }}
                  >
                    {name}
                  </TableCell>
                  <TableCell
                    className={classes.colEmail}
                    style={{ wordBreak: "break-word" }}
                  >
                    {source}
                  </TableCell>
                  {console.log("customer?.created",)}
                  <TableCell className={classes.colOrders}>
                    {customer?.created ? (
                      <DateTime date={customer?.created} showMoment={false} />
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colOrders}>
                    {type === "ADD" ? (
                      <>
                        <AddIcon color="primary" className={classes.addIcon} />
                        <span style={{ color: "#06847B" }}>{Bill}</span>
                      </>
                    ) : (
                      <>
                        <RemoveIcon className={classes.subIcon} />
                        <span style={{ color: "#D72C0D" }}>{Bill}</span>
                      </>
                    )}
                  </TableCell>
                  <TableCell className={classes.colOrders}>
                    {lifetimeBalance}
                    {/* )} */}
                  </TableCell>
                  <TableCell className={classes.colOrders}>
                    {Reason}
                    {/* )} */}
                  </TableCell>
                  {/* <TableCell className={classes.colOrders} color="primary">
                    {isSubscribed ? (
                      <span className={classes.colOrders2}>
                        <FormattedMessage defaultMessage="Subscribed" />
                      </span>
                    ) : (
                      <span className={classes.colOrders3}>
                        <FormattedMessage defaultMessage="Not Subscribed" />
                      </span>
                    )}
                  </TableCell> */}
                </TableRow>
              );
            },
            () => (
              <TableRow>
                <TableCell colSpan={numberOfColumns}>
                  <FormattedMessage defaultMessage="No List found" />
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
              countName={totalCount && "Total Customers"}
            />
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
    </div>
  );
};
StoreCreditList.displayName = "StoreCreditList";
export default StoreCreditList;
