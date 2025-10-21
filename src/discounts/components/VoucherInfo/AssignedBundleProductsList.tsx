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
// import Money from "@saleor/components/Money";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
import TableCellAvatar, {
  AVATAR_MARGIN
} from "@saleor/components/TableCellAvatar";
// import StatusLabel from "@saleor/components/StatusLabel";
// import TableCellAvatar, {
//   AVATAR_MARGIN
// } from "@saleor/components/TableCellAvatar";
import TableHead from "@saleor/components/TableHead";
// import TablePagination from "@saleor/components/TablePagination";
// import {
//   AssignedProductsList_products_edges_node,
//   AssignedProductsList_products_edges_node_pricing_priceRangeUndiscounted
// } from "@saleor/discounts/types/AssignedProductsList";
import { renderCollection } from "@saleor/misc";
import { ListActions, ListProps } from "@saleor/types";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { maybe } from "../../../misc";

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
        width: 140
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
    colSku: {
      width: 200
    },
    colQty: {
      width: 200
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
      width: 136 + theme.spacing(0.5)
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
    name: "AssignedBundleProductsList"
  }
);

interface IAssignedBundleProductsListProps
  extends Pick<
    ListProps,
    Exclude<keyof ListProps, "onPreviousPage" | "onNextPage" | "pageInfo">
  >,
  ListActions {
  bundles: any;
  sectionName: string;
  assignClickHandler: () => void;
  unassignClickHandler: (sku: string) => void;
  //   setIsBetterTogether: any;
  //   betterTogetherFlag: boolean;
  assignedBundle: Object;
}

export const AssignedBundleProductsList: React.FC<IAssignedBundleProductsListProps> = props => {
  const {
    disabled,
    // setIsBetterTogether,
    // betterTogetherFlag,
    // isChecked,
    isSelectedBundle,
    bundleListElements,
    bundleToggle,
    bundleToggleAll,
    // pageInfo,
    bundles,
    assignedBundle,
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

  const numberOfColumns = 5;

  const bundleItems =
    Array.isArray(bundles) &&
    bundles.map(bundle => {
      return { id: bundle?.sku };
    });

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
                defaultMessage="Add bundle"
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
              <col className={classes.colsku} />
              <col className={classes.colQty} />
              <col />
            </colgroup>
            <TableHead
              colSpan={numberOfColumns}
              selected={bundleListElements}
              disabled={disabled}
              items={bundleItems ? bundleItems : []}
              toggleAll={bundleToggleAll}
              toolbar={toolbar}
            >
              {(!bundles || bundles.length === 0) && (
                <TableCell className={classes.colCheckbox}>&nbsp;</TableCell>
              )}
              {/* <TableCell className={classes.colName}>
                <span className={classes.colNameHeader}>
                  <FormattedMessage
                    defaultMessage="Name"
                    description="product"
                    id="product"
                  />
                </span>
              </TableCell> */}

              <TableCell className={classes.colSku}>
                <span className={classes.colNameHeader}>
                  <FormattedMessage
                    defaultMessage="Sku"
                    description="sku"
                    id="sku"
                  />
                </span>
              </TableCell>

              <TableCell className={classes.colQty}>
                <span className={classes.colNameHeader}>
                  <FormattedMessage
                    defaultMessage="Quantity"
                    description="quantity"
                    id="quantity"
                  />
                </span>
              </TableCell>

              <TableCell />

            </TableHead>
            <TableBody>
              {renderCollection(
                bundles,
                bundle => {
                  const isSelected = bundle
                    ? isSelectedBundle(bundle?.sku)
                    : false;
                  return (
                    <TableRow
                      selected={isSelected}
                      // hover={!!bundle}
                      key={bundle ? bundle.sku : "skeleton"}
                    // className={classes.link}
                    // onClick={bundle ? onRowClick(bundle?.sku) : undefined}
                    >
                      <TableCell
                        padding="checkbox"
                        className={classes.colCheckbox}
                      >
                        <Checkbox
                          checked={isSelected}
                          disabled={disabled}
                          disableClickPropagation
                          onChange={() => bundleToggle(bundle?.sku)}
                        />
                      </TableCell>


                      <TableCell className={classes.colSku}>
                        {bundle && bundle?.sku ? (
                          bundle?.sku
                        ) : (
                          <Skeleton />
                        )}
                      </TableCell>

                      <TableCell className={classes.colQty}>
                        {bundle ? (
                          bundle?.qty
                        ) : (
                          <Skeleton />
                        )}
                        {/* <span>Quantity</span> */}
                      </TableCell>

                      <TableCell className={classes.colActions}>
                        <IconButton
                          disabled={!bundle}
                          onClick={event => {
                            event.stopPropagation();
                            unassignClickHandler(
                              bundle?.sku
                            );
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
                        defaultMessage="No Products found"
                        id="No_Bundle"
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

AssignedBundleProductsList.displayName = "AssignedBundleProductsList";
export default AssignedBundleProductsList;
