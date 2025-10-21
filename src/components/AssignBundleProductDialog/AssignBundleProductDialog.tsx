import Button from "@material-ui/core/Button";
import CircularProgress from "@material-ui/core/CircularProgress";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TextField from "@material-ui/core/TextField";
import ConfirmButton, {
  ConfirmButtonTransitionState
} from "@saleor/components/ConfirmButton";
import FormSpacer from "@saleor/components/FormSpacer";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import useSearchQuery from "@saleor/hooks/useSearchQuery";
import { buttonMessages } from "@saleor/intl";
import { maybe } from "@saleor/misc";
import { SearchProducts_search_edges_node } from "@saleor/searches/types/SearchProducts";
import useScrollableDialogStyle from "@saleor/styles/useScrollableDialogStyle";
import { FetchMoreProps } from "@saleor/types";
import React, { useEffect } from "react";
import InfiniteScroll from "react-infinite-scroller";
import { FormattedMessage, useIntl } from "react-intl";
import { isJson, setLocalItem } from "../../misc";
import { useConditionJson } from "../../discounts/components/VoucherInfo/useConditionJson";
import ProductRow from "./ProductRow";

export interface FormData {
  products: SearchProducts_search_edges_node[];
  query: string;
}

export interface AssignBundleProductDialogProps extends FetchMoreProps {
  confirmButtonState?: ConfirmButtonTransitionState;
  open: boolean;
  products: SearchProducts_search_edges_node[];
  data: any;
  // collections: SearchCollections_search_edges_node[];
  loading: boolean;
  onClose: () => void;
  onFetch: (value: string) => void;
  onSubmit: (data: SearchProducts_search_edges_node[]) => void;
  // onSubmit: (data: SearchCollections_search_edges_node[]) => void;
  selectedItems?: any | undefined;
  // selectedProdWithDetail?: any;
  isMulti?: boolean;
  hasMore: any;
}

function handleProductAssign(
  product: SearchProducts_search_edges_node,
  isSelected: boolean,
  selectedProducts: SearchProducts_search_edges_node[],
  setSelectedProducts: (data: SearchProducts_search_edges_node[]) => void,
  isMulti: boolean
) {
  if (!isMulti) {
    setSelectedProducts([{ sku: product.variants?.[0].sku }]);
    return;
  }
  if (isSelected) {
    const newProductSelected = selectedProducts.filter(
      selectedProduct => selectedProduct.sku !== product.variants?.[0].sku
    );
    setLocalItem("bundle", JSON.stringify(newProductSelected));
    setSelectedProducts(newProductSelected);
  } else {
    const productSelected = [...selectedProducts, { sku: product.variants?.[0].sku }];
    setLocalItem("bundle", JSON.stringify(productSelected));
    setSelectedProducts(productSelected);
  }
}

/**
 * Modal to show products list with image, name checkbox to show whether it is currently selected
 * @param isMulti - Boolean indicating whether multiple products be selected or only single product with Radio button
 */
const AssignBundleProductDialog: React.FC<AssignBundleProductDialogProps> = props => {
  const {
    confirmButtonState,
    hasMore,
    open,
    loading,
    products,
    // collections,
    onClose,
    onFetch,
    onFetchMore,
    onSubmit,
    selectedItems,
    data,
    // selectedProdWithDetail,
    isMulti = true
  } = props;
  const scrollableDialogClasses = useScrollableDialogStyle({});
  const intl = useIntl();
  const [conditionData] = useConditionJson(data?.conditionJson);
  const assignedSku = maybe(() => conditionData?.values[0].validOnBundle, []);

  const assignedSkuArray = assignedSku && Object.keys(assignedSku);
  // saving in local storage
  const [query, onQueryChange] = useSearchQuery(onFetch);
  const [selectedProducts, setSelectedProducts] = React.useState<
    SearchProducts_search_edges_node[]
  >([]);

  useEffect(() => {
    setLocalItem("bundle", JSON.stringify(selectedItems));
  }, [open]);
  useEffect(() => {
    if (open) {
      const result =
        isJson(localStorage.getItem("bundle")) &&
        JSON.parse(localStorage.getItem("bundle"));
      const final = result ? result : [];
      setSelectedProducts(final);
    }
  }, [open, products]);
  const container = React.useRef<HTMLDivElement>();

  const handleQuantity = (isSelected, minQty, sku) => {
    if (isSelected) {
      setSelectedProducts(prevProducts => {
        prevProducts.map(product => {
          if (product.sku === sku) {
            product.minQuantity = minQty;
          }
        });
        return prevProducts;
      });
      setLocalItem("bundle", JSON.stringify(selectedProducts));
    }
  };

  const handleSubmit = () => {
    onSubmit(selectedProducts);
    localStorage.removeItem("bundle");
  };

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
          id="dialog_header"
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
            defaultMessage: "Search Products",
            id: "Search_products"
          })}
          placeholder={intl.formatMessage({
            defaultMessage:
              "Search by product name, attribute, product type etc...",
            id: "SearchByTypeName"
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
            key="infinite_scroll"
          >
            <ResponsiveTable key="table">
              <TableBody key="table-body">
                {products &&
                  products.map(product => {
                    const isSelected = selectedProducts.some(
                      selectedProduct => selectedProduct?.sku === product?.variants?.[0]?.sku
                    );
                    let skuInput;
                    assignedSkuArray.map(sku => {
                      if (product.variants[0]?.sku === sku) {
                        skuInput = sku;
                      }
                    });
                    const minQty = assignedSku[skuInput];

                    return (
                      <ProductRow
                        isSelected={isSelected}
                        product={product}
                        onQuantityChange={handleQuantity}
                        minQty={minQty}
                        isMulti={isMulti}
                        onCheckChange={handleProductAssign}
                        selectedProducts={selectedProducts}
                        setSelectedProducts={setSelectedProducts}
                        key={product?.id}
                        skuInput={skuInput}
                      />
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
            id="button"
          />
        </ConfirmButton>
      </DialogActions>
    </Dialog>
  );
};
AssignBundleProductDialog.displayName = "AssignBundleProductDialog";
export default AssignBundleProductDialog;
