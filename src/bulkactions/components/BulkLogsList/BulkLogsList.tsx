import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableFooter from "@material-ui/core/TableFooter";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
// import Money from "@saleor/components/Money";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
import TableCellHeader from "@saleor/components/TableCellHeader";
import TablePagination from "@saleor/components/TablePagination";
import { maybe, renderCollection } from "@saleor/misc";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";
// import StatusLabel from "../../../components/StatusLabel/StatusLabel";
// import { translateBoolean } from "../../../intl";
import Date from "@saleor/components/Date";
import Link from "../../../components/Link";
import StatusLabel from "@saleor/components/StatusLabel";
import { getArrowDirection } from "@saleor/utils/sort";
import { BulkLogsListUrlSortField } from "../../urls";
import classNames from "classnames";
import ColumnTooltip from "../../../components/ColumnTooltip";

const useStyles = makeStyles(
  theme => ({
    [theme.breakpoints.up("lg")]: {
      colDate: {
        width: 160
      },
      colFile: {
        width: 130
      },
      colEmail: {
        width: 260
      },
      colName: {
        width: 250
      },
      colCode: {
        width: 175
      },
      coldesc: {
        width: 310,
      },
      colStatus: {
        width: 130
      },
      link: {
        textDecoration: "none"
      }
    },
    ellipsis: {
      overflow: "hidden",
      whiteSpace: "nowrap",
      textOverflow: "ellipsis",
    },
    coldesc: {
      textAlign: "left"
    },
    colCode: {
      textAlign: "left"
    },
    tableRow: {
      cursor: "pointer"
    },
    textRight: {
      textAlign: "right"
    }
  }),
  { name: "BulkLogsList" }
);

interface BulkLogsListProps {
  bulkLogs: any;
  // onRowClick: (id: string) => void;
  disabled: boolean;
  onNextPage: () => void;
}

const numberOfColumns = 6;

const BulkLogsList: React.FC<BulkLogsListProps> = props => {
  const {
    bulkLogs,
    // onRowClick,
    disabled,
    onNextPage,
    onPreviousPage,
    settings,
    pageInfo,
    onUpdateListSettings,
    sort,
    onSort
  } = props;
  const classes = useStyles(props);
  const intl = useIntl();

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
            />
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
      <ResponsiveTable className={classes.table}>
        <TableHead>
          <TableCellHeader
            arrowPosition="right"
            className={classNames(classes.colName, classes.ellipsis)}
            direction={
              // setting direction for sorting
              sort.sort === BulkLogsListUrlSortField.apiName
                ? getArrowDirection(sort.asc)
                : undefined
            }
            onClick={() => onSort(BulkLogsListUrlSortField.apiName)} // sorting function
          >
            <FormattedMessage defaultMessage="Api Name" id="api_name" />
          </TableCellHeader>
          <TableCellHeader
            className={classNames(classes.colEmail, classes.ellipsis)}
            direction={
              // setting direction for sorting
              sort.sort === BulkLogsListUrlSortField.userEmail
                ? getArrowDirection(sort.asc)
                : undefined
            }
            onClick={() => onSort(BulkLogsListUrlSortField.userEmail)} // sorting function
          >
            <FormattedMessage defaultMessage="User Email" id="user_email" />
          </TableCellHeader>
          <TableCellHeader
            className={classNames(classes.colDate, classes.ellipsis)}
            direction={
              // setting direction for sorting
              sort.sort === BulkLogsListUrlSortField.created
                ? getArrowDirection(sort.asc)
                : undefined
            }
            onClick={() => onSort(BulkLogsListUrlSortField.created)} // sorting function
          >
            <FormattedMessage defaultMessage="Created" id="date" />
          </TableCellHeader>
          <TableCellHeader className={classNames(classes.colStatus, classes.ellipsis)}>
            <FormattedMessage defaultMessage="Status" id="status" />
          </TableCellHeader>
          <TableCellHeader className={classNames(classes.colFile, classes.ellipsis)}>
            <FormattedMessage defaultMessage="File" id="file" />
          </TableCellHeader>
          <TableCellHeader
            className={classNames(classes.coldesc, classes.ellipsis)}
            direction={
              // setting direction for sorting
              sort.sort === BulkLogsListUrlSortField.description
                ? getArrowDirection(sort.asc)
                : undefined
            }
            onClick={() => onSort(BulkLogsListUrlSortField.description)} // sorting function
          >
            <FormattedMessage
              defaultMessage="Error Description"
              id="error_description"
            />
          </TableCellHeader>
        </TableHead>
        <TableBody>
          {renderCollection(
            bulkLogs,
            bulkLog => {
              const errorDesc = "Failed on row index : " + bulkLog?.description
              return (
                <TableRow
                  // hover={!!bulkLog}
                  key={bulkLog ? bulkLog?.id : "skeleton"}
                  // onClick={bulkLog && onRowClick(bulkLog?.id)}
                  className={classes.tableRow}
                  data-test="id"
                  data-test-id={maybe(() => bulkLog?.id)}
                >
                  <TableCell className={classNames(classes.colName, classes.ellipsis)}>
                    {maybe<React.ReactNode>(
                      () => bulkLog?.apiName,
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classNames(classes.colEmail, classes.ellipsis)}>
                    {maybe<React.ReactNode>(
                      () => bulkLog?.user?.email,
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classNames(classes.colDate, classes.ellipsis)}>
                    {bulkLog && bulkLog?.created ? (
                      <Date date={bulkLog?.created} />
                    ) : bulkLog && bulkLog?.created === null ? (
                      "-"
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classNames(classes.colStatus, classes.ellipsis)}>
                    {bulkLog && bulkLog?.status ? (
                      <StatusLabel
                        status={
                          bulkLog?.status === "True" ? "success" : "error"
                        }
                        label={
                          bulkLog?.status === "True" ? "Success" : "Failed"
                        }
                      />
                    ) : bulkLog && bulkLog?.status === null ? (
                      "-"
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classNames(classes.colFile, classes.ellipsis)}>
                    {bulkLog?.url !== undefined ? (
                      bulkLog?.url === null ? (
                        "Empty"
                      ) : (
                        <Link
                          className={classes.link}
                          onClick={() => open(bulkLog?.url, "blank")}
                        >
                          <FormattedMessage
                            defaultMessage="Download"
                            description="download file"
                            id="download_file"
                          />
                        </Link>
                      )
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classNames(classes.coldesc, classes.ellipsis)}>
                    <ColumnTooltip
                      title={maybe(() => errorDesc)}
                      toolTopvalue={maybe(() => truncateString(errorDesc, 250))}
                    />
                  </TableCell>
                </TableRow>
              );
            },
            () => (
              <TableRow>
                <TableCell colSpan={numberOfColumns}>
                  <FormattedMessage
                    defaultMessage="No Logs found"
                    id="no_gift_cards"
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
BulkLogsList.displayName = "BulkLogsList";
export default BulkLogsList;
