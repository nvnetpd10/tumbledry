import Button from "@material-ui/core/Button";
import CircularProgress from "@material-ui/core/CircularProgress";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import Radio from "@material-ui/core/Radio";
import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableRow from "@material-ui/core/TableRow";
import TextField from "@material-ui/core/TextField";
import ConfirmButton, {
  ConfirmButtonTransitionState
} from "@saleor/components/ConfirmButton";
import FormSpacer from "@saleor/components/FormSpacer";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import TableCellAvatar from "@saleor/components/TableCellAvatar";
import useSearchQuery from "@saleor/hooks/useSearchQuery";
import { buttonMessages } from "@saleor/intl";
import { maybe } from "@saleor/misc";
import { SearchProductVariants_search_edges_node } from "@saleor/searches/types/SearchProductVariants";
import useScrollableDialogStyle from "@saleor/styles/useScrollableDialogStyle";
import { FetchMoreProps } from "@saleor/types";
import React from "react";
import InfiniteScroll from "react-infinite-scroller";
import { FormattedMessage, useIntl } from "react-intl";

import Checkbox from "../Checkbox";

export interface FormData {
  products: SearchProductVariants_search_edges_node[];
  query: string;
}

const useStyles = makeStyles(
  {
    avatar: {
      "&&:first-child": {
        paddingLeft: 0
      },
      width: 72
    },
    checkboxCell: {
      paddingLeft: 0,
      width: 88
    },
    colName: {
      paddingLeft: 0
    }
  },
  { name: "AssignProductVariantDialog" }
);

export interface AssignProductVariantDialogProps extends FetchMoreProps {
  confirmButtonState: ConfirmButtonTransitionState;
  open: boolean;
  productVariants: SearchProductVariants_search_edges_node[];
  loading: boolean;
  onClose: () => void;
  hasMore: boolean;
  onFetchMore: any;
  onFetch: (value: string) => void;
  onSubmit: (data: SearchProductVariants_search_edges_node[]) => void;
  selectedItems?: string[] | undefined;
  isMulti?: boolean;
}

function handleProductVariantAssign(
  productVariant: SearchProductVariants_search_edges_node,
  isSelected: boolean,
  selectedProductVariants: SearchProductVariants_search_edges_node[],
  setSelectedProductVariants: (
    data: SearchProductVariants_search_edges_node[]
  ) => void,
  isMulti: boolean
) {
  if (!isMulti) {
    setSelectedProductVariants([productVariant]);
    return;
  }
  if (isSelected) {
    setSelectedProductVariants(
      selectedProductVariants.filter(
        selectedProduct => selectedProduct.id !== productVariant.id
      )
    );
  } else {
    setSelectedProductVariants([...selectedProductVariants, productVariant]);
  }
}

/**
 * Modal to show products list with image, name checkbox to show whether it is currently selected
 * @param isMulti - Boolean indicating whether multiple products be selected or only single product with Radio button
 */
const AssignProductVariantDialog: React.FC<AssignProductVariantDialogProps> = props => {
  const {
    confirmButtonState,
    hasMore,
    open,
    loading,
    productVariants,
    onClose,
    onFetch,
    onFetchMore,
    onSubmit,
    selectedItems,
    isMulti = true
  } = props;
  const classes = useStyles(props);
  const scrollableDialogClasses = useScrollableDialogStyle({});

  const intl = useIntl();
  const [query, onQueryChange] = useSearchQuery(onFetch);
  const [selectedProductVariants, setSelectedProductVariants] = React.useState<
    SearchProductVariants_search_edges_node[]
  >(
    maybe(() => {
      if (selectedItems) {
        return productVariants.filter(variant =>
          selectedItems.includes(variant.sku)
        );
      }
      return [];
    }, [])
  );
  const container = React.useRef<HTMLDivElement>();

  const handleSubmit = () => onSubmit(selectedProductVariants);

  const containerHeight = container.current?.scrollHeight - 130;

  return (
    <Dialog
      onClose={onClose}
      open={open}
      classes={{ paper: scrollableDialogClasses.dialog }}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        <FormattedMessage
          defaultMessage="Assign Product"
          description="dialog header"
        />
      </DialogTitle>
      <DialogContent
        className={scrollableDialogClasses.content}
        ref={container}
      >
        <TextField
          name="query"
          value={query}
          onChange={onQueryChange}
          label={intl.formatMessage({
            defaultMessage: "Search Products"
          })}
          placeholder={intl.formatMessage({
            defaultMessage:
              "Search by product name, attribute, product type etc..."
          })}
          fullWidth
          InputProps={{
            autoComplete: "off",
            endAdornment: loading && <CircularProgress size={16} />
          }}
        />
        <FormSpacer />
        <div
          className={scrollableDialogClasses.scrollArea}
          style={{ height: containerHeight }}
        >
          <InfiniteScroll
            pageStart={0}
            loadMore={onFetchMore}
            hasMore={hasMore}
            useWindow={false}
            loader={
              <div className={scrollableDialogClasses.loadMoreLoaderContainer}>
                <CircularProgress size={16} />
              </div>
            }
            threshold={10}
          >
            <ResponsiveTable key="table">
              <TableBody>
                {productVariants &&
                  productVariants.map(variant => {
                    const isSelected = selectedProductVariants.some(
                      selectedProductVariant =>
                        selectedProductVariant.id === variant.id
                    );

                    return (
                      <TableRow key={variant.id}>
                        <TableCellAvatar
                          className={classes.avatar}
                          thumbnail={maybe(() => variant.product.thumbnail.url)}
                        />
                        <TableCell className={classes.colName}>
                          {variant.name || variant.product.name}
                        </TableCell>
                        <TableCell
                          padding="checkbox"
                          className={classes.checkboxCell}
                        >
                          {isMulti && (
                            <Checkbox
                              checked={isSelected}
                              onChange={() =>
                                handleProductVariantAssign(
                                  variant,
                                  isSelected,
                                  selectedProductVariants,
                                  setSelectedProductVariants,
                                  isMulti
                                )
                              }
                            />
                          )}

                          {!isMulti && (
                            <Radio
                              name="assign-product-radio-btn"
                              inputProps={{ "aria-label": "assign" }}
                              color="primary"
                              checked={isSelected}
                              onChange={() =>
                                handleProductVariantAssign(
                                  variant,
                                  isSelected,
                                  selectedProductVariants,
                                  setSelectedProductVariants,
                                  isMulti
                                )
                              }
                            />
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
              </TableBody>
            </ResponsiveTable>
          </InfiniteScroll>
        </div>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>
          <FormattedMessage {...buttonMessages.back} />
        </Button>
        <ConfirmButton
          transitionState={confirmButtonState}
          color="primary"
          variant="contained"
          type="submit"
          onClick={handleSubmit}
        >
          <FormattedMessage
            defaultMessage="Assign products"
            description="button"
          />
        </ConfirmButton>
      </DialogActions>
    </Dialog>
  );
};
AssignProductVariantDialog.displayName = "AssignProductVariantDialog";
export default AssignProductVariantDialog;
