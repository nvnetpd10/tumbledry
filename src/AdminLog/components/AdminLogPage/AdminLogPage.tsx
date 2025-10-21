import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableFooter from "@material-ui/core/TableFooter";
import TableRow from "@material-ui/core/TableRow";
import { CSSProperties } from "@material-ui/styles";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
import TableCellHeader from "@saleor/components/TableCellHeader";
import TableHead from "@saleor/components/TableHead";
import TablePagination from "@saleor/components/TablePagination";
import { maybe, renderCollection } from "@saleor/misc";
import React from "react";
import Container from "@saleor/components/Container";
import { FormattedMessage, useIntl } from "react-intl";
import Card from "@material-ui/core/Card";
import { getArrowDirection } from "@saleor/utils/sort";
import { AdminLogListUrlSortField } from "@saleor/AdminLog/url";
import { ListActions, SortPage } from "@saleor/types";
import SearchBar from "../../../components/SearchBar/SearchBar";

const useStyles = makeStyles(
  theme => {
    const overflowing: CSSProperties = {
      overflow: "hidden",
      textOverflow: "ellipsis"
    };

    return {
      [theme.breakpoints.up("lg")]: {
        colCustomer: {
          width: 165
        },
        colDate: {
          width: 160
        },
        colSubscriptions: {
          width: 150
        },
        colFulfillment: {
          width: 195
        },
        colNumber: {
          width: 190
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
        textTransform: "capitalize"
      },
      colFulfillment: overflowing,
      colNumber: overflowing,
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
  { name: "AdminLog" }
);

interface AdminLogPageProps
  extends ListActions,
  SortPage<AdminLogListUrlSortField> {
  onNextPage: any;
}

const numberOfColumns = 6;

const AdminLogPage: React.FC<AdminLogPageProps> = props => {
  const {
    disabled,
    settings,
    sort,
    onSort,
    apiCalls,
    pageInfo,
    onPreviousPage,
    onNextPage,
    onUpdateListSettings,
    currentTab,
    initialSearch,
    onAll,
    onTabChange,
    tabs,
    onSearchChange,
    onTabDelete,
    onTabSave,
    showSearchBar,
    onRowClick,
    // onSort,
    // sort,
    isChecked,
    selected,
    toggle,
    toggleAll,
    toolbar
  } = props;

  const intl = useIntl();
  const classes = useStyles();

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

  const apiList = apiCalls ? apiCalls.map(apicall => apicall) : undefined;
  return (
    <Container>
      {/* <PageHeader
        title={intl.formatMessage(sectionNames.adminLogs)}
      ></PageHeader> */}
      <Card>
        {showSearchBar && (
          <SearchBar
            allTabLabel={intl.formatMessage({
              defaultMessage: "All Logs",
              description: "tab name",
              id: "log_tab_name"
            })}
            currentTab={currentTab}
            initialSearch={initialSearch}
            searchPlaceholder={intl.formatMessage({
              defaultMessage: "Search action performed...",
              id: "search_logs"
            })}
            tabs={tabs}
            onAll={onAll}
            onSearchChange={onSearchChange}
            onTabChange={onTabChange}
            onTabDelete={onTabDelete}
            onTabSave={onTabSave}
          />
        )}
        <div className={classes.tableContainer}>
          <ResponsiveTable className={classes.table}>
            <TableFooter>
              <TableRow>
                <TablePagination
                  colSpan={numberOfColumns}
                  settings={settings}
                  hasNextPage={
                    pageInfo && !disabled ? pageInfo.hasNextPage : false
                  }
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
            <TableHead
              toggleAll={toggleAll}
              toolbar={toolbar}
              selected={selected}
              items={[]}
              disabled={disabled}
              colSpan={numberOfColumns}
            >
              <TableCellHeader
                direction={
                  sort?.sort === AdminLogListUrlSortField.apiName
                    ? getArrowDirection(sort.asc)
                    : undefined
                }
                arrowPosition="right"
                onClick={
                  showSearchBar
                    ? () => onSort(AdminLogListUrlSortField.apiName)
                    : undefined
                }
                className={classes.colNumber}
              >
                <FormattedMessage defaultMessage="Api Name" id="api_name" />
              </TableCellHeader>
              <TableCellHeader
                direction={
                  sort?.sort === AdminLogListUrlSortField.actionPerformed
                    ? getArrowDirection(sort.asc)
                    : undefined
                }
                onClick={
                  showSearchBar
                    ? () => onSort(AdminLogListUrlSortField.actionPerformed)
                    : undefined
                }
                className={classes.colDate}
              >
                <FormattedMessage
                  defaultMessage="Action Performed"
                  description="Action Performed of Api"
                  id="action_performed"
                />
              </TableCellHeader>

              <TableCellHeader
                direction={
                  sort?.sort === AdminLogListUrlSortField.userName
                    ? getArrowDirection(sort.asc)
                    : undefined
                }
                onClick={
                  showSearchBar
                    ? () => onSort(AdminLogListUrlSortField.userName)
                    : undefined
                }
                arrowPosition="right"
                className={classes.colCustomer}
              >
                <FormattedMessage
                  defaultMessage="User Name"
                  description="Who Placed Order"
                  id="user_name"
                />
              </TableCellHeader>

              <TableCellHeader
                direction={
                  sort?.sort === AdminLogListUrlSortField.userEmail
                    ? getArrowDirection(sort.asc)
                    : undefined
                }
                onClick={
                  showSearchBar
                    ? () => onSort(AdminLogListUrlSortField.userEmail)
                    : undefined
                }
                className={classes.colCustomer}
              >
                <FormattedMessage
                  defaultMessage="User Email"
                  description="e-mail of user"
                  id="user_email"
                />
              </TableCellHeader>
              <TableCellHeader
                direction={
                  sort?.sort === AdminLogListUrlSortField.date
                    ? getArrowDirection(sort.asc)
                    : undefined
                }
                onClick={
                  showSearchBar
                    ? () => onSort(AdminLogListUrlSortField.date)
                    : undefined
                }
                className={classes.colDate}
              >
                <FormattedMessage
                  defaultMessage="Date"
                  description="Date on which it is called"
                  id="date"
                />
              </TableCellHeader>
              <TableCellHeader
                direction={
                  sort?.sort === AdminLogListUrlSortField.description
                    ? getArrowDirection(sort.asc)
                    : undefined
                }
                onClick={
                  showSearchBar
                    ? () => onSort(AdminLogListUrlSortField.description)
                    : undefined
                }
                className={classes.colFulfillment}
              >
                <FormattedMessage
                  defaultMessage="Description"
                  id="description"
                />
              </TableCellHeader>
            </TableHead>
            <TableBody>
              {renderCollection(
                apiList,
                api => {
                  return (
                    <TableRow
                      className={classes.link}
                      // className={classes.tableRow}
                      onClick={
                        api ? onRowClick(api.id) : undefined
                      }
                      hover={!!api}
                      key={api ? api.id : "skeleton"}
                      data-test="id"
                      data-test-id={maybe(() => api.id)}
                    >
                      <TableCell className={classes.colNumber}>
                        {api ? api?.apiName : <Skeleton />}
                      </TableCell>

                      <TableCell className={classes.colCustomer}>
                        {maybe(() => api.actionPerformed) ? (
                          api.actionPerformed
                        ) : (
                          <Skeleton />
                        )}
                      </TableCell>

                      <TableCell className={classes.colSubscriptions}>
                        {api?.user?.firstName || api?.user?.lastName ? (
                          <>
                            {api?.user?.firstName}
                            &nbsp;
                            {api?.user?.lastName}
                          </>
                        ) : (
                          <Skeleton />
                        )}
                      </TableCell>

                      <TableCell className={classes.colCustomer}>
                        {maybe(() => api.userEmail) !== undefined ? (
                          api.userEmail
                        ) : (
                          <Skeleton />
                        )}
                      </TableCell>

                      <TableCell className={classes.colDate}>
                        {maybe(() => api.created) ? (
                          // <DateTime date={api.created} />
                          getFormattedDate(api.created)
                        ) : (
                          <Skeleton />
                        )}
                      </TableCell>

                      <TableCell className={classes.colPayment}>
                        {maybe(() => api.description) !== undefined ? (
                          api.description === null ? null : (
                            truncateString(api.description, 100)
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
                        defaultMessage="No api calls found"
                        id="no_api_calls"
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
                  hasNextPage={
                    pageInfo && !disabled ? pageInfo.hasNextPage : false
                  }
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
      </Card>
    </Container>
  );
};
AdminLogPage.displayName = "AdminLogPage";
export default AdminLogPage;
