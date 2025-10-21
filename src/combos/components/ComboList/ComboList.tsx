import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableFooter from "@material-ui/core/TableFooter";
import TableRow from "@material-ui/core/TableRow";
import { ComboListQuery_combos_edges_node } from "@saleor/combos/types/ComboListQuery";
import Checkbox from "@saleor/components/Checkbox";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
import StatusLabel from "@saleor/components/StatusLabel";
import TableCellHeader from "@saleor/components/TableCellHeader";
import TableHead from "@saleor/components/TableHead";
import TablePagination from "@saleor/components/TablePagination";
import { maybe, renderCollection } from "@saleor/misc";
import { ListActions, ListProps } from "@saleor/types";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";

const useStyles = makeStyles(
  theme => ({
    [theme.breakpoints.up("lg")]: {
      colAvailability: {
        width: 240
      },
      colName: {
        paddingLeft: 0
      },
      colProducts: {
        width: 240
      }
    },
    colAvailability: {},
    colName: {},
    colProducts: {
      textAlign: "center"
    },
    tableRow: {
      cursor: "pointer" as "pointer"
    }
  }),
  { name: "CollectionList" }
);

interface CollectionListProps extends ListProps, ListActions {
  combos: ComboListQuery_combos_edges_node[];
}

const numberOfColumns = 4;

const CollectionList: React.FC<CollectionListProps> = props => {
  const {
    combos,
    disabled,
    settings,
    onNextPage,
    onPreviousPage,
    onUpdateListSettings,
    onRowClick,
    pageInfo,
    isChecked,
    selected,
    toggle,
    toggleAll,
    toolbar
  } = props;

  const classes = useStyles(props);
  const intl = useIntl();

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
          items={combos}
          toggleAll={toggleAll}
          toolbar={toolbar}
        >
          <TableCellHeader
            //   direction={
            //     sort.sort === CollectionListUrlSortField.name
            //       ? getArrowDirection(sort.asc)
            //       : undefined
            //   }
            arrowPosition="right"
            //   onClick={() => onSort(CollectionListUrlSortField.name)}
            className={classes.colName}
          >
            <FormattedMessage defaultMessage="Combo Name" />
          </TableCellHeader>
          <TableCellHeader
            //   direction={
            //     sort.sort === CollectionListUrlSortField.productCount
            //       ? getArrowDirection(sort.asc)
            //       : undefined
            //   }
            //   onClick={() => onSort(CollectionListUrlSortField.productCount)}
            className={classes.colProducts}
          >
            <FormattedMessage defaultMessage="No. of Products" />
          </TableCellHeader>
          <TableCellHeader
            //   direction={
            //     sort.sort === CollectionListUrlSortField.available
            //       ? getArrowDirection(sort.asc)
            //       : undefined
            //   }
            //   onClick={() => onSort(CollectionListUrlSortField.available)}
            className={classes.colAvailability}
          >
            <FormattedMessage
              defaultMessage="Availability"
              description="combo availability"
            />
          </TableCellHeader>
        </TableHead>
        <TableBody>
          {renderCollection(
            combos,
            combo => {
              const isSelected = combo ? isChecked(combo.id) : false;
              return (
                <TableRow
                  className={classes.tableRow}
                  hover={!!combo}
                  onClick={combo ? onRowClick(combo.id) : undefined}
                  key={combo ? combo.id : "skeleton"}
                  selected={isSelected}
                  data-test="id"
                  data-test-id={maybe(() => combo.id)}
                >
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={isSelected}
                      disabled={disabled}
                      disableClickPropagation
                      onChange={() => toggle(combo.id)}
                    />
                  </TableCell>
                  <TableCell className={classes.colName} data-test="name">
                    {maybe<React.ReactNode>(
                      () =>
                        combo.variant.name
                          ? combo.variant.name
                          : combo.variant.product.name,
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colProducts}>
                    {maybe<React.ReactNode>(
                      () => combo.variants.totalCount,
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell
                    className={classes.colAvailability}
                    data-test="published"
                    data-test-published={maybe(() => combo.isPublished)}
                  >
                    {maybe(
                      () => (
                        <StatusLabel
                          status={combo.isPublished ? "success" : "error"}
                          label={
                            combo.isPublished
                              ? intl.formatMessage({
                                  defaultMessage: "Published",
                                  description: "combo is published"
                                })
                              : intl.formatMessage({
                                  defaultMessage: "Not published",
                                  description: "combo is not published"
                                })
                          }
                        />
                      ),
                      <Skeleton />
                    )}
                  </TableCell>
                </TableRow>
              );
            },
            () => (
              <TableRow>
                <TableCell colSpan={numberOfColumns}>
                  <FormattedMessage defaultMessage="No combos found" />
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

CollectionList.displayName = "CollectionList";
export default CollectionList;
