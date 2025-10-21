// import { Typography } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableFooter from "@material-ui/core/TableFooter";
import TableRow from "@material-ui/core/TableRow";
import Checkbox from "@saleor/components/Checkbox";
// import { DateTime } from "@saleor/components/Date";
// import Money from "@saleor/components/Money";
// import Percent from "@saleor/components/Percent";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
import TableCellHeader from "@saleor/components/TableCellHeader";
import TableHead from "@saleor/components/TableHead";
import TablePagination from "@saleor/components/TablePagination";
import { VoucherRulesList_voucherRule_edges_node } from "@saleor/discounts/types/VoucherRulesList";
import { VoucherListUrlSortField } from "@saleor/discounts/urls";
import { maybe, renderCollection } from "@saleor/misc";
import { ListActions, ListProps, SortPage } from "@saleor/types";
// import { DiscountValueTypeEnum } from "@saleor/types/globalTypes";
import { getArrowDirection } from "@saleor/utils/sort";
// import { getFooterColSpanWithBulkActions } from "@saleor/utils/tables";
import React from "react";
import { FormattedMessage } from "react-intl";

// import { VoucherRulesList_vouchers_edges_node } from "../../types/VoucherList";



export interface VoucherListProps
  extends ListProps,
  ListActions,
  SortPage<VoucherListUrlSortField> {
  defaultCurrency: string;
  vouchers: VoucherRulesList_voucherRule_edges_node[];
}

const useStyles = makeStyles(
  theme => ({
    [theme.breakpoints.up("lg")]: {
      colEnd: {
        width: 180
      },
      colMinSpent: {
        width: 150
      },
      colName: {},
      colStart: {
        width: 180
      },
      colUses: {
        width: 150
      },
      colValue: {
        width: 150
      },
    },
    colEnd: {
      textAlign: "right"
    },
    colMinSpent: {
      textAlign: "right",
      width: 150
    },
    colName: {
      width: 180,
      paddingLeft: 0
    },
    colStart: {
      textAlign: "right",
      width: 180
    },
    colStatus: {
      width: 120,
      textAlign: "center"
    },
    colUses: {
      textAlign: "right"
    },
    colValue: {
      textAlign: "right"
    },
    tableRow: {
      cursor: "pointer"
    },
    textRight: {
      textAlign: "right"
    }
  }),
  { name: "VoucherList" }
);

const numberOfColumns = 6;

const VoucherList: React.FC<VoucherListProps> = props => {
  const {
    settings,
    // defaultCurrency,
    disabled,
    onNextPage,
    onPreviousPage,
    onUpdateListSettings,
    onRowClick,
    onSort,
    pageInfo,
    vouchers,
    isChecked,
    selected,
    sort,
    toggle,
    toggleAll,
    toolbar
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
        <TableHead
          colSpan={numberOfColumns}
          selected={selected}
          disabled={disabled}
          items={vouchers}
          toggleAll={toggleAll}
          toolbar={toolbar}
        >
          <TableCellHeader
            // direction={
            //   sort.sort === VoucherListUrlSortField.code
            //     ? getArrowDirection(sort.asc)
            //     : undefined
            // }
            arrowPosition="right"
            // onClick={() => onSort(VoucherListUrlSortField.code)}
            className={classes.colName}
          >
            <FormattedMessage defaultMessage="Name" description="rule name" />
          </TableCellHeader>
          <TableCellHeader
            // direction={
            //   sort.sort === VoucherListUrlSortField.minSpent
            //     ? getArrowDirection(sort.asc)
            //     : undefined
            // }
            textAlign="right"
            // onClick={() => onSort(VoucherListUrlSortField.minSpent)}
            className={classes.colMinSpent}
          >
            <FormattedMessage defaultMessage="Code" description="coupon code" />
          </TableCellHeader>
          <TableCellHeader
            direction={
              sort.sort === VoucherListUrlSortField.startDate
                ? getArrowDirection(sort.asc)
                : undefined
            }
            arrowPosition="right"
            textAlign="right"
            onClick={() => onSort(VoucherListUrlSortField.startDate)}
            className={classes.colStart}
          >
            <FormattedMessage
              defaultMessage="Created"
              description="Created on"
            />
          </TableCellHeader>
          <TableCellHeader
            // direction={
            //   sort.sort === VoucherListUrlSortField.endDate
            //     ? getArrowDirection(sort.asc)
            //     : undefined
            // }
            textAlign="right"
            // onClick={() => onSort(VoucherListUrlSortField.endDate)}
            className={classes.colEnd}
          >
            <FormattedMessage
              defaultMessage="Ends"
              description="voucher is active until date"
            />
          </TableCellHeader>
          {/* <TableCellHeader
            // direction={
            //   sort.sort === VoucherListUrlSortField.value
            //     ? getArrowDirection(sort.asc)
            //     : undefined
            // }
            textAlign="right"
            // onClick={() => onSort(VoucherListUrlSortField.value)}
            className={classes.colValue}
          >
            <FormattedMessage
              defaultMessage="Value"
              description="voucher value"
            />
          </TableCellHeader> */}
          <TableCellHeader
            // direction={
            //   sort.sort === VoucherListUrlSortField.status
            //     ? getArrowDirection(sort.asc)
            //     : undefined
            // }
            // textAlign="right"
            // onClick={() => onSort(VoucherListUrlSortField.status)}
            className={classes.colStatus}
          >
            <FormattedMessage
              defaultMessage="Status"
              description="voucher status"
            />
          </TableCellHeader>
          {/* <TableCellHeader
            // direction={
            //   sort.sort === VoucherListUrlSortField.limit
            //     ? getArrowDirection(sort.asc)
            //     : undefined
            // }
            textAlign="right"
            // onClick={() => onSort(VoucherListUrlSortField.limit)}
            className={classes.colUses}
          >
            <FormattedMessage
              defaultMessage="Uses"
              description="voucher uses"
            />
          </TableCellHeader> */}
        </TableHead>
        <TableBody>
          {renderCollection(
            vouchers,
            voucher => {
              const isSelected = voucher ? isChecked(voucher.id) : false;
              return (
                <TableRow
                  className={!!voucher ? classes.tableRow : undefined}
                  hover={!!voucher}
                  key={voucher ? voucher.id : "skeleton"}
                  selected={isSelected}
                  onClick={voucher ? onRowClick(voucher?.id) : undefined}
                >
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={isSelected}
                      disabled={disabled}
                      disableClickPropagation
                      onChange={() => toggle(voucher.id)}
                    />
                  </TableCell>
                  <TableCell className={classes.colName}>
                    {maybe<React.ReactNode>(() => voucher.name, <Skeleton />)}
                  </TableCell>
                  <TableCell className={classes.colMinSpent}>
                    {maybe<React.ReactNode>(
                      () =>
                        voucher.links?.edges[0]?.node?.code
                          ? voucher.links?.edges[0]?.node?.code
                          : "-",
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colStart}>
                    {maybe(() => voucher && voucher.created) ? (
                      // <DateTime date={order.created} />
                      getFormattedDate(voucher.created)
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colEnd}>
                    {voucher && voucher?.endDate ? (
                      getFormattedDate(voucher.endDate)
                    ) : voucher && voucher.endDate === null ? (
                      "-"
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  {/* <TableCell
                    className={classes.colValue}
                    onClick={voucher ? onRowClick(voucher.id) : undefined}
                  > */}
                  {/* {"-"} */}
                  {/* {voucher &&
                  voucher.discountValueType &&
                  voucher.discountValue ? (
                    voucher.discountValueType ===
                    DiscountValueTypeEnum.FIXED ? (
                      <Money
                        money={{
                          amount: voucher.discountValue,
                          currency: defaultCurrency
                        }}
                      />
                    ) : (
                      <Percent amount={voucher.discountValue} />
                    )
                  ) : (
                    <Skeleton />
                  )} */}
                  {/* </TableCell> */}
                  <TableCell className={classes.colStatus}>
                    {voucher && voucher.isEnabled ? (
                      <span>true</span>
                    ) : (
                      <span>false</span>
                    )}
                    {/* {maybe<React.ReactNode>(
                      () =>
                        voucher.isEnabled ? (
                          <h1>{voucher.isEnabled}</h1>
                        ) : (
                          <h1>{!voucher.isEnabled}</h1>
                        ),
                      <Skeleton />
                    )} */}
                  </TableCell>

                  {/* <TableCell className={classes.colUses}>
                    {maybe<React.ReactNode>(() => "-", <Skeleton />)}
                  </TableCell> */}
                </TableRow>
              );
            },
            () => (
              <TableRow>
                <TableCell colSpan={numberOfColumns}>
                  <FormattedMessage defaultMessage="No vouchers found" />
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
VoucherList.displayName = "VoucherList";
export default VoucherList;
