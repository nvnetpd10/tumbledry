import {
  Button,
  Card,
  IconButton,
  TableBody,
  TableCell,
  TableRow
} from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import DeleteIcon from "@material-ui/icons/Delete";
import CardTitle from "@saleor/components/CardTitle";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
import TableCellAvatar, {
  AVATAR_MARGIN
} from "@saleor/components/TableCellAvatar";
import TableHead from "@saleor/components/TableHead";
import React from "react";
import { defineMessages, FormattedMessage, useIntl } from "react-intl";

import { maybe, renderCollection } from "../../../misc";

const messages = defineMessages({
  childrenProducts: {
    defaultMessage: "Up Sell Product",
    description: "children products",
    id: "child_product"
  }
  //   mainProduct: {
  //     defaultMessage: "Main Combo Product",
  //     description: "main combo product",
  //     id: "main_product"
  //   }
});

// enum messagesTypes {
//   childrenProducts = "childrenProducts",
//   mainProduct = "mainProduct"
// }

type messagesType = "childrenProducts";

const useStyles = makeStyles(
  theme => ({
    colActions: {
      "&:last-child": {
        paddingRight: 0
      },
      width: 76 + theme.spacing(0.5)
    },
    colName: {
      paddingLeft: 0,
      width: "auto"
    },
    colNameLabel: {
      marginLeft: AVATAR_MARGIN
    },
    colPublished: {
      width: 200
    },
    colType: {
      width: 200
    },
    table: {
      tableLayout: "fixed"
    },
    tableRow: {
      cursor: "pointer"
    }
  }),
  { name: "CollectionProducts" }
);

export interface OnSaleProductProps {
  onAdd: () => void;
  variants: any[];
  messageType: messagesType;
  unAssignProd: () => void;
}

const numberOfColumns = 5;

const OnSaleProduct: React.FC<OnSaleProductProps> = props => {
  const { onAdd, variants, messageType, unAssignProd } = props;

  const classes = useStyles(props);
  const intl = useIntl();

  return (
    <Card>
      <CardTitle
        title={intl.formatMessage(messages[messageType])}
        toolbar={
          <Button variant="text" color="primary" onClick={onAdd}>
            <FormattedMessage
              defaultMessage="Assign product"
              description="button"
            />
          </Button>
        }
      />
      <ResponsiveTable className={classes.table}>
        <TableHead
          colSpan={numberOfColumns}
          disabled={false}
          items={maybe(() => variants)}
          toolbar={toolbar}
          selected={0}
          checkFlag={true}
        >
          <TableCell className={classes.colName}>
            <span className={classes.colNameLabel}>
              <FormattedMessage
                defaultMessage={`${
                  variants.length ? "Name" : "No product found."
                }`}
                description="product name"
                id="on_sale_prod_id"
              />
            </span>
          </TableCell>

          <TableCell className={classes.colActions} />
        </TableHead>

        {variants?.length !== 0 && (
          <TableBody>
            {renderCollection(
              maybe(() => variants),
              variant => {
                const isSelected = false;

                const price = variant?.pricing?.price?.gross?.amount
                  ? `(Rs. ${variant?.pricing?.price?.gross?.amount})`
                  : "";
                return (
                  <TableRow
                    className={classes.tableRow}
                    hover={!!variant}
                    key={variant ? variant.id : "skeleton"}
                    selected={isSelected}
                  >
                    <TableCellAvatar
                      className={classes.colName}
                      thumbnail={maybe(() => variant.thumbnail.url)}
                    >
                      {maybe<React.ReactNode>(
                        () =>
                          `${variant.name || variant.product.name} ${price}`,
                        <Skeleton />
                      )}
                    </TableCellAvatar>

                    <TableCell className={classes.colActions}>
                      <IconButton disabled={!variant} onClick={unAssignProd}>
                        <DeleteIcon color="primary" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                );
              },
              () => (
                <TableRow>
                  <TableCell />
                  <TableCell colSpan={numberOfColumns}>
                    <FormattedMessage defaultMessage="No products found" />
                  </TableCell>
                </TableRow>
              )
            )}
          </TableBody>
        )}
      </ResponsiveTable>
    </Card>
  );
};

OnSaleProduct.displayName = "OnSaleProduct";
export default OnSaleProduct;
