import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import IconButton from "@material-ui/core/IconButton";
import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableRow from "@material-ui/core/TableRow";
import DeleteIcon from "@material-ui/icons/Delete";
import CardTitle from "@saleor/components/CardTitle";
import Checkbox from "@saleor/components/Checkbox";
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
    defaultMessage: "Children Products",
    description: "children products"
  },
  mainProduct: {
    defaultMessage: "Main Combo Product",
    description: "main combo product"
  }
});

// enum messagesTypes {
//   childrenProducts = "childrenProducts",
//   mainProduct = "mainProduct"
// }

type messagesType = "childrenProducts" | "mainProduct";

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

export interface ComboMainProductProps {
  onAdd: () => void;
  variants: any[];
  messageType: messagesType;
}

const numberOfColumns = 5;

const ComboMainProduct: React.FC<ComboMainProductProps> = props => {
  const { onAdd, variants, messageType } = props;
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
        >
          <TableCell className={classes.colName}>
            <span className={classes.colNameLabel}>
              <FormattedMessage
                defaultMessage="Name"
                description="product name"
              />
            </span>
          </TableCell>

          <TableCell className={classes.colActions} />
        </TableHead>

        <TableBody>
          {renderCollection(
            maybe(() => variants),
            variant => {
              const isSelected = false;

              return (
                <TableRow
                  className={classes.tableRow}
                  hover={!!variant}
                  key={variant ? variant.id : "skeleton"}
                  selected={isSelected}
                >
                  <TableCell padding="checkbox">
                    <Checkbox
                      checked={isSelected}
                      disabled={false}
                      disableClickPropagation
                      //   onChange={() => toggle(product.id)}
                    />
                  </TableCell>
                  <TableCellAvatar
                    className={classes.colName}
                    thumbnail={maybe(() => variant.thumbnail.url)}
                  >
                    {maybe<React.ReactNode>(
                      () => variant.name || variant.product.name,
                      <Skeleton />
                    )}
                  </TableCellAvatar>

                  <TableCell className={classes.colActions}>
                    <IconButton
                      disabled={!variant}
                      //   onClick={event => onProductUnassign(product.id, event)}
                    >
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
      </ResponsiveTable>
    </Card>
  );
};

ComboMainProduct.displayName = "ComboMainProduct";
export default ComboMainProduct;
