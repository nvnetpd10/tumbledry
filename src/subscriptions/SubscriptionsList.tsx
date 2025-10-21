import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
// import TableHead from "@material-ui/core/TableHead";
import TableFooter from "@material-ui/core/TableFooter";
import TableRow from "@material-ui/core/TableRow";
import { CSSProperties } from "@material-ui/styles";
import { DateTime } from "@saleor/components/Date";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
import TableCellHeader from "@saleor/components/TableCellHeader";
import TableHead from "@saleor/components/TableHead";
import TablePagination from "@saleor/components/TablePagination";
import useListSettings from "@saleor/hooks/useListSettings";
import useNavigator from "@saleor/hooks/useNavigator";
import usePaginator, {
  createPaginationState
} from "@saleor/hooks/usePaginator";
import { maybe, renderCollection } from "@saleor/misc";
import { ListViews } from "@saleor/types";
import createSortHandler from "@saleor/utils/handlers/sortHandler";
import { getArrowDirection, getSortParams } from "@saleor/utils/sort";
import React from "react";
import { FormattedMessage } from "react-intl";

import { useSubscriptionsQuery } from "./queries";
import { subscriptionsListing_subscriptions_edges_node } from "./types/subscriptionsListing";
import {
  subscriptionsListUrl,
  SubscriptionsListUrlQueryParams,
  SubscriptionsListUrlSortField
} from "./urls";
import { getSubsriptionQuantity, getSubsriptionType } from "./utils";

const useStyles = makeStyles(
  theme => {
    const overflowing: CSSProperties = {
      overflow: "hidden",
      textOverflow: "ellipsis"
    };

    return {
      [theme.breakpoints.up("lg")]: {
        // colCustomer: {
        //   width: 200
        // },
      },
      colStartDate: {
        ...overflowing
      },
      colEndDate: {
        ...overflowing
      },
      colQuantity: {
        width: 100
      },
      colType: {
        width: 100
      }
      // link: {
      //   cursor: "pointer"
      // }
    };
  },
  { name: "SubscriptionList" }
);

export interface ISubscriptionsList {
  params: SubscriptionsListUrlQueryParams;
  additionalProps: any;
}

const SubscriptionsList: React.FC<ISubscriptionsList> = ({
  params,
  additionalProps
}) => {
  const queryParams = { last: 20 };
  const navigate = useNavigator();
  const paginate = usePaginator();
  const { data, loading } = useSubscriptionsQuery({
    displayLoader: true,
    variables: queryParams
  });
  const { listElements, toggleAll } = additionalProps;
  const { updateListSettings, settings } = useListSettings(
    ListViews.ORDER_LIST
  );
  const subscriptions = data?.subscriptions?.edges?.map(item => item.node);
  // const pageInfo = data?.subscriptions?.pageInfo;

  const classes = useStyles({});
  const numberOfColumns = 6;
  const sort = getSortParams(params);
  const handleSort = createSortHandler(navigate, subscriptionsListUrl, params);

  const paginationState = createPaginationState(settings.rowNumber, params);
  const { loadNextPage, loadPreviousPage, pageInfo } = paginate(
    maybe(() => data?.subscriptions?.pageInfo),
    paginationState,
    params
  );

  return (
    <div className={classes.tableContainer}>
      <ResponsiveTable className={classes.table}>
        <TableFooter>
          <TableRow>
            <TablePagination
              colSpan={numberOfColumns}
              hasNextPage={pageInfo && !loading ? pageInfo.hasNextPage : false}
              onNextPage={loadNextPage}
              onUpdateListSettings={updateListSettings}
              hasPreviousPage={
                pageInfo && !loading ? pageInfo.hasPreviousPage : false
              }
              onPreviousPage={loadPreviousPage}
            />
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
      <ResponsiveTable className={classes.table}>
        <TableHead
          toggleAll={toggleAll}
          colSpan={numberOfColumns}
          selected={listElements.length}
          disabled={loading}
          items={[]}
          // items={subscriptions}
        >
          <TableCellHeader
            arrowPosition="right"
            // className={classes.colUserName}
          >
            <FormattedMessage defaultMessage="Customer Name" />
          </TableCellHeader>
          <TableCellHeader
            arrowPosition="right"
            direction={
              sort.sort === SubscriptionsListUrlSortField.product
                ? getArrowDirection(sort.asc)
                : undefined
            }
            onClick={() => handleSort(SubscriptionsListUrlSortField.product)}
            // className={classes.colProductName}
          >
            <FormattedMessage defaultMessage="Product Name" />
          </TableCellHeader>
          <TableCellHeader
            arrowPosition="right"
            textAlign="center"
            direction={
              sort.sort === SubscriptionsListUrlSortField.type
                ? getArrowDirection(sort.asc)
                : undefined
            }
            onClick={() => handleSort(SubscriptionsListUrlSortField.type)}
            className={classes.colType}
          >
            <FormattedMessage defaultMessage="Type" />
          </TableCellHeader>
          <TableCellHeader
            arrowPosition="right"
            className={classes.colQuantity}
          >
            <FormattedMessage defaultMessage="Quantity" />
          </TableCellHeader>
          <TableCellHeader
            arrowPosition="right"
            // className={classes.colStartDate}
          >
            <FormattedMessage defaultMessage="Start Date" />
          </TableCellHeader>
          <TableCellHeader arrowPosition="right">
            <FormattedMessage defaultMessage="End Date" />
          </TableCellHeader>
        </TableHead>

        <TableBody>
          {renderCollection(
            subscriptions,
            (subscription: subscriptionsListing_subscriptions_edges_node) => (
              <TableRow
                hover
                // className={!!subscription ? classes.link : undefined}
                // onClick={subscription ? onRowClick(subscription.id) : undefined}
                key={subscription ? subscription.id : "skeleton"}
              >
                <TableCell>
                  {maybe(() => subscription.user.firstName) ? (
                    `${subscription.user.firstName} ${subscription.user.lastName}`
                  ) : (
                    <Skeleton />
                  )}
                </TableCell>

                <TableCell>
                  {maybe(() => subscription.product.name) ? (
                    `${subscription.product.name}`
                  ) : (
                    <Skeleton />
                  )}
                </TableCell>

                <TableCell className={classes.colType} align="center">
                  {maybe(() => subscription.quantity) ? (
                    `${getSubsriptionType(subscription.quantity)}`
                  ) : (
                    <Skeleton />
                  )}
                </TableCell>

                <TableCell className={classes.colQuantity} align="center">
                  {maybe(() => subscription.quantity) ? (
                    `${getSubsriptionQuantity(
                      subscription.quantity,
                      getSubsriptionType(subscription.quantity)
                    )}`
                  ) : (
                    <Skeleton />
                  )}
                </TableCell>

                <TableCell className={classes.colStartDate}>
                  {maybe(() => subscription.startDate) ? (
                    <DateTime date={subscription.startDate} />
                  ) : (
                    <Skeleton />
                  )}
                </TableCell>

                <TableCell className={classes.colEndDate}>
                  {maybe(() => subscription.endDate) ? (
                    <DateTime date={subscription.endDate} />
                  ) : (
                    <Skeleton />
                  )}
                </TableCell>
              </TableRow>
            ),
            () => (
              <TableRow>
                <TableCell colSpan={numberOfColumns}>
                  <FormattedMessage defaultMessage="No subscriptions found" />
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
              hasNextPage={pageInfo && !loading ? pageInfo.hasNextPage : false}
              onNextPage={loadNextPage}
              onUpdateListSettings={updateListSettings}
              hasPreviousPage={
                pageInfo && !loading ? pageInfo.hasPreviousPage : false
              }
              onPreviousPage={loadPreviousPage}
            />
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
    </div>
  );
};

SubscriptionsList.displayName = "SubscriptionsList";
export { SubscriptionsList };
