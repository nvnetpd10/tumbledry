import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableFooter from "@material-ui/core/TableFooter";
import TableRow from "@material-ui/core/TableRow";
import { CheckoutListQuery_filterCheckouts_edges_node_user } from "@saleor/checkouts/types/CheckoutListQuery";
import Checkbox from "@saleor/components/Checkbox";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
import TableCellHeader from "@saleor/components/TableCellHeader";
import TableHead from "@saleor/components/TableHead";
import TablePagination from "@saleor/components/TablePagination";
import { CustomerAddresses_user } from "@saleor/customers/types/CustomerAddresses";
import { CustomerDetails_user } from "@saleor/customers/types/CustomerDetails";
import { CustomerListUrlSortField } from "@saleor/customers/urls";
import { getUserName, maybe, renderCollection } from "@saleor/misc";
import { OrderDetails_order_user } from "@saleor/orders/types/OrderDetails";
import { SearchCustomers_search_edges_node } from "@saleor/searches/types/SearchCustomers";
import { ListActions, ListProps, SortPage } from "@saleor/types";
import { getArrowDirection } from "@saleor/utils/sort";
import React from "react";
import { FormattedMessage } from "react-intl";

import { ListCustomers_customers_edges_node } from "../../types/ListCustomers";
import { customerPath } from "../../urls";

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
    colEmail: {},
    colOrderDate: {
      width: 150
    },
    colOrderNo: {
      width: 175
    },
    colName: {
      paddingLeft: 0
    },
    colOrders: {
      textAlign: "center"
    },
    tableRow: {
      cursor: "pointer"
    }
  }),
  { name: "CustomerList" }
);

export interface CustomerListProps
  extends ListProps,
    ListActions,
    SortPage<CustomerListUrlSortField> {
  customers: ListCustomers_customers_edges_node[];
  totalCount: number;
}

export const getCustomerEmail = (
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
const numberOfColumns = 8;

const CustomerList: React.FC<CustomerListProps> = props => {
  const {
    settings,
    disabled,
    customers,
    totalCount,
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
              countName={totalCount && "Total Customers"}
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
            direction={
              sort.sort === CustomerListUrlSortField.name
                ? getArrowDirection(sort.asc)
                : undefined
            }
            arrowPosition="right"
            onClick={() => onSort(CustomerListUrlSortField.name)}
            className={classes.colName}
            // style={{padding:"0px"}}
          >
            <FormattedMessage defaultMessage="Customer Name" />
          </TableCellHeader>
          <TableCellHeader
            direction={
              sort.sort === CustomerListUrlSortField.email
                ? getArrowDirection(sort.asc)
                : undefined
            }
            onClick={() => onSort(CustomerListUrlSortField.email)}
            className={classes.colEmail}
          >
            <FormattedMessage defaultMessage="Customer Email" />
          </TableCellHeader>
          <TableCellHeader
            direction={
              sort.sort === CustomerListUrlSortField.orders
                ? getArrowDirection(sort.asc)
                : undefined
            }
            textAlign="center"
            arrowPosition="right"
            onClick={() => onSort(CustomerListUrlSortField.orders)}
            className={[classes.colOrders, classes.colOrderNo]}
          >
            <FormattedMessage defaultMessage="No. of Orders" />
          </TableCellHeader>
          <TableCellHeader textAlign="center" className={classes.colOrderDate}>
            <FormattedMessage defaultMessage="First Order" />
          </TableCellHeader>
          <TableCellHeader textAlign="center" className={classes.colOrderDate}>
            <FormattedMessage defaultMessage="Recent Order" />
          </TableCellHeader>
          {/* <TableCellHeader textAlign="center" className={classes.colOrders} style={{padding:"0px"}}>
            <FormattedMessage defaultMessage="Recent Order City" />
          </TableCellHeader> */}
          {/* <TableCellHeader textAlign="center" className={classes.colOrders} style={{ paddingLeft: "60px" }}>
            <FormattedMessage defaultMessage="Customer Tier" />
          </TableCellHeader> */}
          <TableCellHeader textAlign="center" className={classes.colOrders}>
            <FormattedMessage defaultMessage="Wallet Balance" />
          </TableCellHeader>
        </TableHead>
        <TableBody>
          {renderCollection(
            customers,
            customer => {
              const isSelected = customer ? isChecked(customer.id) : false;
              const firstOrder = customer?.firstPlacedOrder.edges;
              const firstOrderDate = firstOrder && getOrderDate(firstOrder);
              const tier = customer?.loyaltyTier;
              const lastOrder = customer?.orders.edges;
              const isSubscribed = customer?.tags?.includes("membership");
              const lastOrderDate = lastOrder && getOrderDate(lastOrder);
              const locationInfo = lastOrder?.length
                ? lastOrder[0].node.shippingAddress
                : undefined;
              const walletBalance = customer?.walletBalance;

              return (
                <TableRow
                  className={!!customer ? classes.tableRow : undefined}
                  hover={!!customer}
                  key={customer ? customer.id : "skeleton"}
                  selected={isSelected}
                  onClick={customer ? onRowClick(customer.id) : undefined}
                >
                  {/* <TableCell padding="checkbox">
                    <Checkbox
                      checked={isSelected}
                      disabled={disabled}
                      disableClickPropagation
                      onChange={() => toggle(customer.id)}
                    />
                  </TableCell> */}
                  <TableCell
                    className={classes.colName}
                    style={{ wordBreak: "break-word" }}
                  >
                    {getUserName(customer)}
                  </TableCell>
                  <TableCell
                    className={classes.colEmail}
                    style={{
                      wordBreak: "break-word",
                      textOverflow: "ellipsis"
                    }}
                  >
                    {maybe<React.ReactNode>(() => getCustomerEmail(customer))}
                  </TableCell>
                  <TableCell className={classes.colOrders}>
                    {maybe<React.ReactNode>(() => customer.orders.totalCount)}
                  </TableCell>
                  <TableCell className={classes.colOrders}>
                    {firstOrderDate}
                  </TableCell>
                  <TableCell className={classes.colOrders}>
                    {lastOrderDate}
                    {/* )} */}
                  </TableCell>
                  {/* <TableCell className={classes.colOrders}>
                    {locationInfo?.city ? (
                      `${locationInfo.city}, ${locationInfo.postalCode}`
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell> */}
                  {/* <TableCell className={classes.colOrders} color="primary">
                    {tier ? (
                      <span className={classes.colOrders2}>
                        {tier}
                      </span>
                    ) : <></>}
                  </TableCell> */}
                  <TableCell className={classes.colOrders} color="primary">
                    {walletBalance ? (
                      <span className={classes.colOrders}>{walletBalance}</span>
                    ) : (
                      <></>
                    )}
                  </TableCell>
                </TableRow>
              );
            },
            () => (
              <TableRow>
                <TableCell colSpan={numberOfColumns}>
                  <FormattedMessage defaultMessage="No customers found" />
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
CustomerList.displayName = "CustomerList";
export default CustomerList;
