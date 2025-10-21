import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import IconButton from "@material-ui/core/IconButton";
import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
// import TableFooter from "@material-ui/core/TableFooter";
import TableRow from "@material-ui/core/TableRow";
import DeleteIcon from "@material-ui/icons/Delete";
import CardTitle from "@saleor/components/CardTitle";
import Checkbox from "@saleor/components/Checkbox";
import Money from "@saleor/components/Money";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
import TableHead from "@saleor/components/TableHead";
// import TablePagination from "@saleor/components/TablePagination";
import {
  AssignedProductsList_products_edges_node,
  AssignedProductsList_products_edges_node_pricing_priceRangeUndiscounted
} from "@saleor/discounts/types/AssignedProductsList";
import { renderCollection } from "@saleor/misc";
import { ListActions, ListProps } from "@saleor/types";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { maybe } from "../../../misc";
import {
  SortableTableBody,
  SortableTableRow
} from "@saleor/components/SortableTable";
import { ReorderAction } from "../../../types";

const useStyles = makeStyles(
  theme => ({
    [theme.breakpoints.up("lg")]: {
      colName: {
        width: 280
      },
      colPrice: {
        width: 140
      },
      colPublished: {
        width: 180
      },
      colType: {
        width: 150
      },
      colActions: {
        width: 80
      }
    },
    colCheckbox: {
      width: 30
    },
    colFill: {
      padding: 0,
      width: "100%"
    },
    colName: {},
    // colNameHeader: {
    //   marginLeft: AVATAR_MARGIN
    // },
    colPrice: {
      textAlign: "right"
    },
    colPublished: {},
    colType: {},
    colActions: {
      "&:last-child": {
        paddingRight: 0
      },
      width: 76 + theme.spacing(0.5)
    },
    link: {
      cursor: "pointer"
    },
    table: {
      tableLayout: "fixed"
    },
    tableContainer: {
      overflow: "auto",
      maxHeight: "95vh"
    },
    textLeft: {
      textAlign: "left"
    },
    textRight: {
      textAlign: "right"
    },
    colGrab: {
      width: 30
    }
  }),
  {
    name: "AssignedProductsList"
  }
);

interface IAssignedProductsListProps
  extends Pick<
    ListProps,
    Exclude<keyof ListProps, "onPreviousPage" | "onNextPage" | "pageInfo">
  >,
  ListActions {
  products: AssignedProductsList_products_edges_node[];
  sectionName: string;
  assignClickHandler: () => void;
  unassignClickHandler: (id: string, sku: string[]) => void;
  onRelatedProductReorder: ReorderAction
}

export const AssignedProductsList: React.FC<IAssignedProductsListProps> = props => {
  const {
    disabled,
    isChecked,
    // pageInfo,
    products,
    selected,
    toggle,
    toggleAll,
    toolbar,
    // onNextPage,
    // onPreviousPage,
    onRowClick,
    sectionName,
    assignClickHandler,
    unassignClickHandler,
    onRelatedProductReorder
  } = props;
  const classes = useStyles(props);
  const intl = useIntl();

  const numberOfColumns = 4;
  const getProductPrice = (
    priceRangeUndiscounted: AssignedProductsList_products_edges_node_pricing_priceRangeUndiscounted
  ) => {
    if (!priceRangeUndiscounted) {
      return null;
    }

    const { start, stop } = priceRangeUndiscounted;
    const {
      gross: { amount: startAmount }
    } = start;
    const {
      gross: { amount: stopAmount }
    } = stop;

    if (startAmount === stopAmount) {
      return (
        <Money
          money={{
            amount: startAmount,
            currency: start.gross.currency
          }}
        />
      );
    } else {
      return (
        <>
          <Money
            money={{
              amount: startAmount,
              currency: start.gross.currency
            }}
          />
          {" - "}
          <Money
            money={{
              amount: stopAmount,
              currency: stop.gross.currency
            }}
          />
        </>
      );
    }
  };

  return (
    <>
      <Card>
        <CardTitle
          title={sectionName}
          toolbar={
            <Button
              color="primary"
              variant="text"
              onClick={assignClickHandler}
            >
              <FormattedMessage
                defaultMessage="Add product"
                description="button"
                id="button"
              />
            </Button>
          }
        />
        <div className={classes.tableContainer}>
          <ResponsiveTable className={classes.table}>
            <colgroup>
              <col className={classes.colGrab} />
              <col className={classes.colCheckbox} />
              <col className={classes.colName} />
              <col className={classes.colActions} />
            </colgroup>
            <TableHead
              colSpan={numberOfColumns}
              selected={selected}
              disabled={disabled}
              items={products}
              toggleAll={toggleAll}
              toolbar={toolbar}
              dragRows
            >
              {(!products || products.length === 0) && (
                <TableCell className={classes.colCheckbox}>&nbsp;</TableCell>
              )}

              <TableCell className={classes.colName}>
                <FormattedMessage
                  defaultMessage="Name"
                  description="product"
                  id="product"
                />
              </TableCell>

              {(!products || products.length === 0) && (
                <TableCell className={classes.colCheckbox}>&nbsp;</TableCell>
              )}

              <TableCell className={classes.colActions}>
                <FormattedMessage
                  defaultMessage="Action"
                  description="action"
                  id="action"
                />
              </TableCell>
            </TableHead>
            {/* <TableFooter>
          <TableRow>
            <TablePagination
              colSpan={numberOfColumns}
              hasNextPage={pageInfo && !disabled ? pageInfo.hasNextPage : false}
              onNextPage={onNextPage}
              hasPreviousPage={
                pageInfo && !disabled ? pageInfo.hasPreviousPage : false
              }
              onPreviousPage={onPreviousPage}
            />
          </TableRow>
        </TableFooter> */}
            <SortableTableBody onSortEnd={onRelatedProductReorder}>
              {renderCollection(
                products,
                (product, valueIndex) => {
                  const isSelected = product ? isChecked(product?.id) : false;
                  return (
                    <SortableTableRow
                      className={!!product ? classes.link : undefined}
                      hover={!!product}
                      onClick={product && onRowClick(product.id)}
                      key={maybe(() => product.id)}
                      index={valueIndex || 0}
                    >
                      <TableCell
                        padding="checkbox"
                        className={classes.colCheckbox}
                      >
                        <Checkbox
                          checked={isSelected}
                          disabled={disabled}
                          disableClickPropagation
                          onChange={() => toggle(product.id)}
                        />
                      </TableCell>
                      <TableCell
                        className={classes.colName}
                      >
                        {product ? product.name : <Skeleton />}
                      </TableCell>

                      <TableCell className={classes.colActions}>
                        <IconButton
                          disabled={!product}
                          onClick={event => {
                            event.stopPropagation();
                            unassignClickHandler(
                              product.id,
                              product.variants?.map(variant => variant?.sku)
                            );
                          }}
                        >
                          <DeleteIcon color="primary" />
                        </IconButton>
                      </TableCell>
                    </SortableTableRow>
                  )
                },
                () => (
                  <TableRow>
                    <TableCell colSpan={numberOfColumns}>
                      <FormattedMessage
                        defaultMessage="No products found"
                        id="No_Products"
                      />
                    </TableCell>
                  </TableRow>
                )
              )}
            </SortableTableBody>
          </ResponsiveTable>
        </div>
      </Card>
    </>
  );
};

AssignedProductsList.displayName = "AssignedProductsList";
export default AssignedProductsList;
