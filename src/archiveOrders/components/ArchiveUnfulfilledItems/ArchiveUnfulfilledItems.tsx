import { TableFooter } from "@material-ui/core";
import Card from "@material-ui/core/Card";
import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import CardTitle from "@saleor/components/CardTitle";
import Money from "@saleor/components/Money";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
import StatusLabel from "@saleor/components/StatusLabel";
import TableCellAvatar, {
  AVATAR_MARGIN
} from "@saleor/components/TableCellAvatar";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";

import { maybe } from "../../../misc";

const useStyles = makeStyles(
  theme => ({
    clickableRow: {
      cursor: "pointer"
    },
    colFooter: {
      color: theme.palette.primary.main,
      fontSize: "1.3rem",
      fontWeight: theme.typography.fontWeightMedium
    },
    colName: {
      paddingLeft: 0,
      width: 240
    },
    colNameLabel: {
      marginLeft: AVATAR_MARGIN
    },
    colPrice: {
      textAlign: "right",
      width: 80
    },
    colQuantity: {
      textAlign: "center",
      width: 80
    },
    colSku: {
      textAlign: "left",
      // textOverflow: "ellipsis",
      overflowWrap: "anywhere",
      width: 140,
      padding: "0 0.25rem"
    },
    colTotal: {
      textAlign: "center",
      width: 80
    },
    statusBar: {
      paddingTop: 0
    },
    table: {
      tableLayout: "fixed"
    }
  }),
  { name: "ArchiveUnfulfilledItems" }
);

interface ArchiveUnfulfilledItemsProps {
  lines: any;
  totalPrice: any;
}

const ArchiveUnfulfilledItems: React.FC<ArchiveUnfulfilledItemsProps> = props => {
  const { lines, totalPrice } = props;
  const classes = useStyles(props);

  const intl = useIntl();

  return (
    <Card>
      <CardTitle
        title={
          <StatusLabel
            label={intl.formatMessage(
              {
                defaultMessage: "Fulfilled ({quantity})",
                description: "section header"
              },
              {
                quantity: lines
                  .map(line => line.quantity)
                  .reduce((prev, curr) => prev + curr, 0)
              }
              // {
              //   quantity: lines
              //     .map(line => line.quantity - line.quantityFulfilled)
              //     .reduce((prev, curr) => prev + curr, 0)
              // }
            )}
            status="error"
          />
        }
      />
      <ResponsiveTable className={classes.table}>
        <TableHead>
          <TableRow>
            <TableCell className={classes.colName}>
              <span className={classes.colNameLabel}>
                <FormattedMessage
                  defaultMessage="Product"
                  description="product name"
                />
              </span>
            </TableCell>
            <TableCell className={classes.colSku}>
              <FormattedMessage
                defaultMessage="SKU"
                description="ordered product sku"
              />
            </TableCell>
            <TableCell className={classes.colQuantity}>
              <FormattedMessage
                defaultMessage="Quantity"
                description="ordered products"
              />
            </TableCell>
            <TableCell className={classes.colPrice}>
              <FormattedMessage
                defaultMessage="Price"
                description="product unit price"
              />
            </TableCell>
            <TableCell className={classes.colTotal}>
              <FormattedMessage
                defaultMessage="Total"
                description="Archive line total price"
              />
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {lines.map(line => (
            <TableRow
              className={!!line ? classes.clickableRow : undefined}
              key={maybe(() => line.id)}
            >
              <TableCellAvatar
                className={classes.colName}
                thumbnail={maybe(() => line.productImage)}
              >
                {maybe(() => line.productName) || <Skeleton />}
              </TableCellAvatar>
              <TableCell className={classes.colSku}>
                {line?.productSku || <Skeleton />}
              </TableCell>
              <TableCell className={classes.colQuantity}>
                {maybe(() => line.quantity) || <Skeleton />}
              </TableCell>
              <TableCell className={classes.colPrice}>
                {maybe(() => line.unitPriceGrossAmount) ? (
                  <Money
                    money={{
                      amount: line.unitPriceGrossAmount,
                      currency: "INR"
                    }}
                  />
                ) : (
                  <Skeleton />
                )}
              </TableCell>
              <TableCell className={classes.colPrice}>
                {maybe(() => line.unitPriceNetAmount) ? (
                  <Money
                    money={{
                      amount: line.unitPriceNetAmount,
                      currency: "INR"
                    }}
                  />
                ) : (
                  <Skeleton />
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter className={classes.colFooter}>
          <TableRow>
            <TableCell></TableCell>
            <TableCell align="right" colSpan={2}>
              <span className={classes.colFooter}>
                <FormattedMessage
                  defaultMessage="Total Gross Amount"
                  description="Total gross amount"
                />
              </span>
            </TableCell>
            <TableCell align="center" colSpan={2}>
              <span className={classes.colFooter}>
                <Money money={totalPrice} />
              </span>
            </TableCell>
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
    </Card>
  );
};
ArchiveUnfulfilledItems.displayName = "ArchiveUnfulfilledItems";
export default ArchiveUnfulfilledItems;
