import { TableFooter } from "@material-ui/core";
import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import CardActions from "@material-ui/core/CardActions";
import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import {
  CheckoutDetailsQuery_checkout_lines,
  CheckoutDetailsQuery_checkout_totalPrice_gross
} from "@saleor/checkouts/types/CheckoutDetailsQuery";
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

import { isFreeProduct, maybe } from "../../../misc";
// import { OrderDetails_order_lines } from "../../types/OrderDetails";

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
      width: "auto"
    },
    colNameLabel: {
      marginLeft: AVATAR_MARGIN
    },
    colPrice: {
      textAlign: "right",
      width: 120
    },
    colQuantity: {
      textAlign: "center",
      width: 120
    },
    colSku: {
      textAlign: "right",
      textOverflow: "ellipsis",
      width: 120
    },
    colTotal: {
      textAlign: "right",
      width: 120
    },
    statusBar: {
      paddingTop: 0
    },
    table: {
      tableLayout: "fixed"
    }
  }),
  { name: "CheckoutUnfulfilledItems" }
);

interface CheckoutUnfulfilledItemsProps {
  canFulfill: boolean;
  lines: CheckoutDetailsQuery_checkout_lines[];
  grandTotal: CheckoutDetailsQuery_checkout_totalPrice_gross;
  onFulfill: () => void;
}

const CheckoutUnfulfilledItems: React.FC<CheckoutUnfulfilledItemsProps> = props => {
  const { canFulfill, lines, onFulfill, grandTotal } = props;
  const classes = useStyles(props);
  const intl = useIntl();

  return (
    <Card>
      <CardTitle
        title={
          <StatusLabel
            label={intl.formatMessage(
              {
                defaultMessage: "Unfulfilled ({quantity})",
                description: "section header"
              },
              {
                quantity: lines
                  .map(line => line.quantity)
                  .reduce((prev, curr) => prev + curr, 0)
              }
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
                description="checkout line total price"
              />
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {lines.map(line => (
            <TableRow
              className={!!line ? classes.clickableRow : undefined}
              hover={!!line}
              key={maybe(() => line.id)}
            >
              <TableCellAvatar
                className={classes.colName}
                thumbnail={maybe(() => line.variant.product.thumbnail.url)}
              >
                {maybe(() => line.variant.product.name) || <Skeleton />}
              </TableCellAvatar>
              <TableCell className={classes.colSku}>
                {line?.variant.sku || <Skeleton />}
              </TableCell>
              <TableCell className={classes.colQuantity}>
                {maybe(() => line.quantity) || <Skeleton />}
              </TableCell>
              <TableCell className={classes.colPrice}>
                {maybe(() => line) ? (
                  isFreeProduct(line) ? (
                    "free"
                  ) : (
                    <Money money={line.variant.price} />
                  )
                ) : (
                  <Skeleton />
                )}
              </TableCell>
              <TableCell className={classes.colTotal}>
                {maybe(() => line) ? (
                  isFreeProduct(line) ? (
                    "free"
                  ) : (
                    <Money money={line.totalPrice.gross} />
                  )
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
                  defaultMessage="Grand Total"
                  description="Grand Total"
                />
              </span>
            </TableCell>
            <TableCell align="center" colSpan={2}>
              <span className={classes.colFooter}>
                <Money money={grandTotal} />
              </span>
            </TableCell>
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
      {canFulfill && (
        <CardActions>
          <Button variant="text" color="primary" onClick={onFulfill}>
            <FormattedMessage defaultMessage="Fulfill" description="button" />
          </Button>
        </CardActions>
      )}
    </Card>
  );
};
CheckoutUnfulfilledItems.displayName = "CheckoutUnfulfilledItems";
export default CheckoutUnfulfilledItems;
