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
import StatusLabel from "@saleor/components/StatusLabel";
import TableCellAvatar, {
  AVATAR_MARGIN
} from "@saleor/components/TableCellAvatar";
import TableHead from "@saleor/components/TableHead";
// import TablePagination from "@saleor/components/TablePagination";
import {
  AssignedProductsList_products_edges_node,
  AssignedProductsList_products_edges_node_pricing_priceRangeUndiscounted
} from "@saleor/discounts/types/AssignedProductsList";
import { maybe, renderCollection } from "@saleor/misc";
import { ListActions, ListProps } from "@saleor/types";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";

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
      width: 52
    },
    colFill: {
      padding: 0,
      width: "100%"
    },
    colName: {},
    colNameHeader: {
      // marginLeft: AVATAR_MARGIN
    },
    colPrice: {
      display: "flex",
      justifyContent: "center",
      width: "100%",
      marginTop: "20px",
      marginLeft: "1rem"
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
      overflow: "scroll",
      maxHeight: "95vh"
    },
    textLeft: {
      textAlign: "left"
    },
    textRight: {
      textAlign: "right"
    }
  }),
  {
    name: "AssignedCollectionsList"
  }
);

interface IAssignedCollectionsListProps
  extends Pick<
      ListProps,
      Exclude<keyof ListProps, "onPreviousPage" | "onNextPage" | "pageInfo">
    >,
    ListActions {
  collections: any;
  sectionName: string;
  assignClickHandler: () => void;
  unassignClickHandler: (id: string[]) => void;
  setIsBetterTogether: any;
  betterTogetherFlag: boolean;
}

export const AssignedCollectionsList: React.FC<IAssignedCollectionsListProps> = props => {
  const {
    disabled,
    // setIsBetterTogether,
    // betterTogetherFlag,
    // isChecked,
    isSelectedCollection,
    collectionListElements,
    collectionToggle,
    collectionToggleAll,
    // pageInfo,
    collections,
    // selected,
    // toggle,
    // toggleAll,
    toolbar,
    // onNextPage,
    // onPreviousPage,
    onRowClick,
    sectionName,
    assignClickHandler,
    unassignClickHandler
  } = props;
  const classes = useStyles(props);
  const intl = useIntl();

  const numberOfColumns = 4;
  // const getProductPrice = (
  //   priceRangeUndiscounted: AssignedProductsList_products_edges_node_pricing_priceRangeUndiscounted
  // ) => {
  //   if (!priceRangeUndiscounted) {
  //     return null;
  //   }

  //   const { start, stop } = priceRangeUndiscounted;
  //   const {
  //     gross: { amount: startAmount }
  //   } = start;
  //   const {
  //     gross: { amount: stopAmount }
  //   } = stop;

  //   if (startAmount === stopAmount) {
  //     return (
  //       <Money
  //         money={{
  //           amount: startAmount,
  //           currency: start.gross.currency
  //         }}
  //       />
  //     );
  //   } else {
  //     return (
  //       <>
  //         <Money
  //           money={{
  //             amount: startAmount,
  //             currency: start.gross.currency
  //           }}
  //         />
  //         {" - "}
  //         <Money
  //           money={{
  //             amount: stopAmount,
  //             currency: stop.gross.currency
  //           }}
  //         />
  //       </>
  //     );
  //   }
  // };

  return (
    <>
      <Card>
        <CardTitle
          title={sectionName}
          toolbar={
            <Button
              color="primary"
              variant="text"
              onClick={() => {
                assignClickHandler();
              }}
            >
              <FormattedMessage
                defaultMessage="Add collection"
                description="button"
                id="button"
              />
            </Button>
          }
        />
        <div className={classes.tableContainer}>
          <ResponsiveTable className={classes.table}>
            <colgroup>
              <col className={classes.colCheckbox} />
              <col className={classes.colName} />
              <col className={classes.colPrice} />
              <col className={classes.colActions} />
            </colgroup>
            <TableHead
              colSpan={numberOfColumns}
              selected={collectionListElements}
              disabled={disabled}
              items={collections}
              toggleAll={collectionToggleAll}
              toolbar={toolbar}
            >
              {(!collections || collections.length === 0) && (
                <TableCell className={classes.colCheckbox}>&nbsp;</TableCell>
              )}
              <TableCell className={classes.colName}>
                <span className={classes.colNameHeader}>
                  <FormattedMessage
                    defaultMessage="Collection Name"
                    description="collection"
                    id="collection"
                  />
                </span>
              </TableCell>
              {/* <TableCell className={classes.colType}>
                <FormattedMessage
                  defaultMessage="Type"
                  description="product type"
                />
              </TableCell>
              <TableCell className={classes.colPublished}>
                <FormattedMessage
                  defaultMessage="Published"
                  description="product status"
                />
              </TableCell> */}
              <TableCell className={classes.colPrice}>
                {/* {collections && collections?.products?.totalCount && (
                  <FormattedMessage
                    defaultMessage="Products"
                    description="Total Products"
                  />
                )} */}
                <FormattedMessage
                  defaultMessage="Products"
                  description="Total Products"
                  id="Total_Products"
                />
              </TableCell>
              <TableCell className={classes.colActions} />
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
            <TableBody>
              {renderCollection(
                collections,
                collection => {
                  const isSelected = collection
                    ? isSelectedCollection(collection?.id)
                    : false;
                  // console.log("this is output", product);
                  return (
                    <TableRow
                      selected={isSelected}
                      hover={!!collection}
                      key={collection ? collection.id : "skeleton"}
                      className={classes.link}
                      onClick={collection && onRowClick(collection.id)}
                    >
                      <TableCell
                        padding="checkbox"
                        className={classes.colCheckbox}
                      >
                        <Checkbox
                          checked={isSelected}
                          disabled={disabled}
                          disableClickPropagation
                          onChange={() => collectionToggle(collection.id)}
                        />
                      </TableCell>
                      {/* <TableCellAvatar
                        className={classes.colName}
                        thumbnail={maybe(() => collection.thumbnail.url)}
                      >
                        {collection ? collection.name : <Skeleton />}
                      </TableCellAvatar> */}
                      <TableCell className={classes.colType}>
                        {collection && collection.name ? (
                          collection.name
                        ) : (
                          <Skeleton />
                        )}
                      </TableCell>
                      {/* <TableCell className={classes.colPublished}>
                        {product &&
                        maybe(() => product.isPublished !== undefined) ? (
                          <StatusLabel
                            label={
                              product.isPublished
                                ? intl.formatMessage({
                                    defaultMessage: "Published",
                                    description: "product",
                                    id: "productStatusLabel"
                                  })
                                : intl.formatMessage({
                                    defaultMessage: "Not published",
                                    description: "product",
                                    id: "productStatusLabel"
                                  })
                            }
                            status={product.isPublished ? "success" : "error"}
                          />
                        ) : (
                          <Skeleton />
                        )}
                      </TableCell> */}
                      <TableCell className={classes.colPrice}>
                        {collection?.products.totalCount}
                      </TableCell>

                      <TableCell className={classes.colActions}>
                        <IconButton
                          disabled={!collection}
                          onClick={event => {
                            event.stopPropagation();
                            unassignClickHandler(collection.id);
                          }}
                        >
                          <DeleteIcon color="primary" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  );
                },
                () => (
                  <TableRow>
                    <TableCell colSpan={numberOfColumns}>
                      <FormattedMessage
                        defaultMessage="No collections found"
                        id="No_Collection"
                      />
                    </TableCell>
                  </TableRow>
                )
              )}
            </TableBody>
          </ResponsiveTable>
        </div>
      </Card>
    </>
  );
};

AssignedCollectionsList.displayName = "AssignedCollectionsList";
export default AssignedCollectionsList;
