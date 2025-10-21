import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableFooter from "@material-ui/core/TableFooter";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import { CSSProperties } from "@material-ui/styles";
import { DateTime } from "@saleor/components/Date";
import Money from "@saleor/components/Money";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
import TableCellHeader from "@saleor/components/TableCellHeader";
import TablePagination from "@saleor/components/TablePagination";
import { getCustomerEmail } from "@saleor/customers/components/CustomerList";
import { maybe, renderCollection } from "@saleor/misc";
import { ListProps } from "@saleor/types";
import { getArrowDirection } from "@saleor/utils/sort";
import { ArchiveListUrlSortField } from "@saleor/archiveOrders/urls";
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
        colDate: {
          width: 100
        },
        colEmail: {
          width: 180
        },
        colNote: {
          width: 75,
          padding: 0
        },
        colName: {
          width: 150
        },
        colNumber: {
          width: 150
        },
        colPayment: {
          width: 220
        },
        colStatus: {
          width: 120
        },
        colTotal: {
          width: 120
        }
      },
      colEmail: overflowing,
      colName: { overflowing },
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
  { name: "ArchiveList" }
);

interface ArchiveListProps extends ListProps {
  archives: any;
}

const numberOfColumns = 7;

export const ArchiveList: React.FC<ArchiveListProps> = props => {
  const {
    archives,
    sort,
    onSort,
    onRowClick,
    disabled,
    onNextPage,
    onPreviousPage,
    settings,
    pageInfo,
    onUpdateListSettings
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
            />
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
      <ResponsiveTable className={classes.table}>
        <TableHead>
          <TableCellHeader
            direction={
              sort.sort === ArchiveListUrlSortField.customer
                ? getArrowDirection(sort.asc)
                : undefined
            }
            onClick={() => onSort(ArchiveListUrlSortField.customer)}
            className={classes.colName}
          >
            <FormattedMessage
              defaultMessage="Customer"
              description="full name"
              id="full_name"
            />
          </TableCellHeader>
          <TableCellHeader className={classes.colEmail}>
            <FormattedMessage defaultMessage="Email" id="email" />
          </TableCellHeader>
          <TableCellHeader
            direction={
              sort.sort === ArchiveListUrlSortField.date
                ? getArrowDirection(sort.asc)
                : undefined
            }
            onClick={() => onSort(ArchiveListUrlSortField.date)}
            className={classes.colDate}
          >
            <FormattedMessage defaultMessage="Created" id="date" />
          </TableCellHeader>
          <TableCellHeader
            direction={
              sort.sort === ArchiveListUrlSortField.fulfillment
                ? getArrowDirection(sort.asc)
                : undefined
            }
            onClick={() => onSort(ArchiveListUrlSortField.fulfillment)}
            className={classes.colStatus}
          >
            <FormattedMessage
              defaultMessage="Status"
              description="Status"
              id="status"
            />
          </TableCellHeader>
          <TableCellHeader
            direction={
              sort.sort === ArchiveListUrlSortField.number
                ? getArrowDirection(sort.asc)
                : undefined
            }
            onClick={() => onSort(ArchiveListUrlSortField.number)}
            className={classes.colNumber}
          >
            <FormattedMessage
              defaultMessage="Number"
              description="Number with Archive"
              id="phone"
            />
          </TableCellHeader>
          <TableCellHeader
            direction={
              sort.sort === ArchiveListUrlSortField.total
                ? getArrowDirection(sort.asc)
                : undefined
            }
            textAlign="right"
            onClick={() => onSort(ArchiveListUrlSortField.total)}
            className={classes.colTotal}
          >
            <FormattedMessage
              defaultMessage="Total Gross"
              description="total order price"
              id="total_gross"
            />
          </TableCellHeader>
        </TableHead>
        <TableBody>
          {renderCollection(
            archives,
            archive => {
              return (
                <TableRow
                  hover={!!archive}
                  className={!!archive ? classes.link : undefined}
                  onClick={archive ? onRowClick(archive.id) : undefined}
                  key={archive ? archive.id : "skeleton"}
                >
                  <TableCell className={classes.colName}>
                    {maybe(() => archive.billingAddress) ? (
                      <>
                        {archive.billingAddress.firstName}
                        &nbsp;
                        {archive.billingAddress.lastName}
                      </>
                    ) : maybe(() => archive.user.email) !== undefined ? (
                      archive.user.email
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colEmail}>
                    {maybe(() =>
                      archive.userEmail || getCustomerEmail(archive.user) ? (
                        <>
                          {" "}
                          {archive.userEmail ||
                            getCustomerEmail(archive.user)}{" "}
                        </>
                      ) : (
                        <Skeleton />
                      )
                    )}
                  </TableCell>
                  <TableCell className={classes.colDate}>
                    {maybe(() => archive.created) ? (
                      <DateTime date={archive.created} />
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colStatus}>
                    {maybe(() => archive.status) !== undefined ? (
                      <>{archive.status} </>
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colNumber}>
                    {archive?.user?.phone ? (
                      <> {archive.user.phone} </>
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colTotal}>
                    {maybe(() => archive.totalGrossAmount) ? (
                      <Money
                        money={{
                          amount: archive.totalGrossAmount,
                          currency: "INR"
                        }}
                      />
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
                    defaultMessage="No archives found"
                    id="no_archives_found"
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
            />
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
    </div>
  );
};
ArchiveList.displayName = "ArchiveList";
export default ArchiveList;
