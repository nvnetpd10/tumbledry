import { makeStyles } from "@material-ui/core/styles";
import React from "react";
import Radio from "@material-ui/core/Radio";
import TableCell from "@material-ui/core/TableCell";
import TableRow from "@material-ui/core/TableRow";
import TableCellAvatar from "@saleor/components/TableCellAvatar";
import Skeleton from "@saleor/components/Skeleton";
import { maybe, setLocalItem } from "../../misc";
import Checkbox from "../Checkbox";

export interface ProductRowProps {
  isSelected: boolean;
  product: any;
  onQuantityChange: any;
  minQty: number;
  isMulti: boolean;
  onCheckChange: any;
  selectedProducts: any;
  setSelectedProducts: any;
  skuInput: string;
}

const useStyles = makeStyles(
  theme => ({
    avatar: {
      "&&:first-child": {
        paddingLeft: 0
      },
      width: 180
    },
    checkboxCell: {
      "&&:first-child": {
        width: 30
      },
      paddingLeft: 0,
      textAlign: "right"
    },
    input: {
      width: 100,
      fontSize: 15,
      padding: theme.spacing(1.5, 1),
      border: `1px solid ${theme.palette.divider}`,
      outline: "none",
      borderRadius: 4
    },
    inputCell: {
      width: 70
    }
  }),
  { name: "ProductRow" }
);
const ProductRow: React.FC<ProductRowProps> = props => {
  const {
    isSelected,
    product,
    onQuantityChange,
    minQty,
    isMulti,
    onCheckChange,
    selectedProducts,
    setSelectedProducts,
    skuInput
  } = props;
  const classes = useStyles(props);
  const [minQuantity, setMinQuantity] = React.useState<any>(
    minQty ? minQty : null
  );

  if (selectedProducts?.length > 0) {
    setSelectedProducts(prevProducts => {
      prevProducts.map(product => {
        if (skuInput === product?.sku) {
          product.minQuantity = minQuantity;
        }
      });
      return prevProducts;
    });
    setLocalItem("bundle", JSON.stringify(selectedProducts));
  }

  return (
    <TableRow key={product.id}>
      <TableCellAvatar
        className={classes.avatar}
        thumbnail={maybe(() => product.thumbnail.url)}
      >
        {product ? product.name : <Skeleton />}
      </TableCellAvatar>
      <TableCell className={classes.inputCell}>
        <input
          type="number"
          name="min_qty"
          min="0"
          placeholder="Min Qty"
          className={classes.input}
          onChange={e => {
            onQuantityChange(isSelected, +e.target.value, product?.variants?.[0].sku);
            setMinQuantity(+e.target.value);
          }}
          value={minQuantity !== 0 && minQuantity}
        />
      </TableCell>
      <TableCell padding="checkbox" className={classes.checkboxCell}>
        {isMulti && (
          <Checkbox
            checked={isSelected}
            onChange={e => {
              onCheckChange(
                product,
                isSelected,
                selectedProducts,
                setSelectedProducts,
                isMulti
              );
              onQuantityChange(
                Boolean(e.target.checked),
                minQuantity,
                product?.variants?.[0].sku
              );
            }}
          />
        )}

        {!isMulti && (
          <Radio
            name="assign-product-radio-btn"
            inputProps={{ "aria-label": "assign" }}
            color="primary"
            checked={isSelected}
            onChange={() =>
              onCheckChange(
                product,
                isSelected,
                selectedProducts,
                setSelectedProducts,
                isMulti
              )
            }
          />
        )}
      </TableCell>
    </TableRow>
  );
};
ProductRow.displayName = "ProductRow";
export default ProductRow;
