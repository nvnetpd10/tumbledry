import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableFooter from "@material-ui/core/TableFooter";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import { CSSProperties } from "@material-ui/styles";
import { DateTime } from "@saleor/components/Date";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
import TableCellHeader from "@saleor/components/TableCellHeader";
import TablePagination from "@saleor/components/TablePagination";
import { ExportListUrlSortField } from "@saleor/Exports/urls";
import { maybe, renderCollection } from "@saleor/misc";
import { ListProps } from "@saleor/types";
import { getArrowDirection } from "@saleor/utils/sort";
import React from "react";
import { FormattedMessage } from "react-intl";
import Link from "../../../components/Link";
const useStyles = makeStyles(
  theme => {
    const overflowing: CSSProperties = {
      overflow: "hidden",
      textOverflow: "ellipsis"
    };

    return {
      [theme.breakpoints.up("lg")]: {
        colDate: {
          width: 130,
          cursor: "pointer"
        },
        colEmail: {
          width: 200
        },
        colName: {
          width: 150
        },
        colMessage: {
          width: 180
        },
        colStatus: {
          width: 120
        }
      },
      colEmail: overflowing,
      colName: { overflowing }
    };
  },
  { name: "ExportList" }
);

interface ExportListProps extends ListProps {
  exportList: any;
  totalCount: number;
}

const numberOfColumns = 4;

const ExportList: React.FC<ExportListProps> = props => {
  const {
    exportList,
    totalCount,
    sort,
    onSort,
    // onRowClick,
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
              totalCount={totalCount}
              countName={totalCount && "Total Exports"}
            />
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
      <ResponsiveTable className={classes.table}>
        <TableHead>
          <TableCellHeader className={classes.colEmail}>
            <FormattedMessage defaultMessage="User Email" id="user_email" />
          </TableCellHeader>
          <TableCellHeader className={classes.colName}>
            <FormattedMessage defaultMessage="User Name" id="user_email" />
          </TableCellHeader>
          <TableCellHeader
            direction={
              sort.sort === ExportListUrlSortField.createdAt
                ? getArrowDirection(sort.asc)
                : undefined
            }
            arrowPosition="right"
            onClick={() => onSort(ExportListUrlSortField.createdAt)}
            className={classes.colDate}
          >
            <FormattedMessage defaultMessage="Created At" id="created_at" />
          </TableCellHeader>
          <TableCellHeader
            direction={
              sort.sort === ExportListUrlSortField.status
                ? getArrowDirection(sort.asc)
                : undefined
            }
            onClick={() => onSort(ExportListUrlSortField.status)}
            className={classes.colStatus}
          >
            <FormattedMessage
              defaultMessage="Status"
              description="status"
              id="status"
            />
          </TableCellHeader>
          <TableCellHeader className={classes.colMessage}>
            <FormattedMessage defaultMessage="File" id="file" />
          </TableCellHeader>
        </TableHead>
        <TableBody>
          {renderCollection(
            exportList,
            exports => {
              return (
                <TableRow>
                  <TableCell className={classes.colEmail}>
                    {maybe(() => exports.user.email) ? exports.user.email : <Skeleton />}
                  </TableCell>
                  <TableCell className={classes.colName}>
                    {maybe(() => exports.user.firstName) || maybe(() => exports.user.lastName) ? (
                      <>
                        {exports?.user.firstName}
                        &nbsp;
                        {exports?.user?.lastName}
                      </>
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colDate}>
                    {exports?.createdAt ? (
                      <DateTime date={exports.createdAt} />
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>

                  <TableCell className={classes.colStatus}>
                    {maybe(() => exports.status) ? (
                      exports.status
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>

                  <TableCell className={classes.colMessage}>
                    {maybe(() => exports.url) !== undefined ? (
                      exports?.url === null ? (
                        "Empty"
                      ) : (
                        <Link
                          style={{
                            textDecoration: "none"
                          }}
                          onClick={() => open(exports.url, "blank")}
                        >
                          <FormattedMessage
                            defaultMessage="Download File"
                            description="download file"
                            id="download_file"
                          />
                        </Link>
                      )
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
                    defaultMessage="No exports found"
                    id="no_export_files"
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
              countName={totalCount && "Total Exports"}
            />
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
    </div>
  );
};
ExportList.displayName = "ExportList";
export default ExportList;
