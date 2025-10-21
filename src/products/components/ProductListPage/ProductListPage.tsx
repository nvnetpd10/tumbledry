import { CircularProgress } from "@material-ui/core";
import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import makeStyles from "@material-ui/core/styles/makeStyles";
import CardMenu from "@saleor/components/CardMenu";
import ColumnPicker, {
  ColumnPickerChoice
} from "@saleor/components/ColumnPicker";
import Container from "@saleor/components/Container";
import FilterBar from "@saleor/components/FilterBar";
import PageHeader from "@saleor/components/PageHeader";
import { ProductListColumns } from "@saleor/config";
import { sectionNames } from "@saleor/intl";
import {
  GridAttributes_availableInGrid_edges_node,
  GridAttributes_grid_edges_node
} from "@saleor/products/types/GridAttributes";
import { ProductList_products_edges_node } from "@saleor/products/types/ProductList";
import {
  FetchMoreProps,
  FilterPageProps,
  ListActions,
  PageListProps,
  SortPage
} from "@saleor/types";
import React, { useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";

import { ProductListUrlSortField } from "../../urls";
import ProductList from "../ProductList";
import {
  createFilterStructure,
  ProductFilterKeys,
  ProductListFilterOpts
} from "./filters";

export interface ProductListPageProps
  extends PageListProps<ProductListColumns>,
    ListActions,
    FilterPageProps<ProductFilterKeys, ProductListFilterOpts>,
    FetchMoreProps,
    SortPage<ProductListUrlSortField> {
  activeAttributeSortId: string;
  totalCount?: number;
  availableInGridAttributes: GridAttributes_availableInGrid_edges_node[];
  currencySymbol: string;
  gridAttributes: GridAttributes_grid_edges_node[];
  totalGridAttributes: number;

  products: ProductList_products_edges_node[];
  onExport: () => void;
  uploadShopifyProductPrice: (file: File) => void;
  uploadInventory: (file: File) => void;
  uploadShopifyProductTag: (file: File) => void;
  uploadProductBulkPrice: (file: File) => void;
  syncInventory: () => void;
}

const useStyles = makeStyles(
  theme => ({
    columnPicker: {
      margin: theme.spacing(0, 3)
    },
    fileField: {
      display: "none"
    },
    colSpinner: {
      "& svg": {
        textAlign: "right",
        margin: "0"
      },
      marginBottom: "-6px"
    },
    btn: {
      display: "flex",
      marginLeft: "16px",
      minWidth: "10rem"
    }
  }),
  { name: "ProductListPage" }
);

export const ProductListPage: React.FC<ProductListPageProps> = props => {
  const {
    currencySymbol,
    currentTab,
    defaultSettings,
    gridAttributes,
    totalCount,
    availableInGridAttributes,
    filterOpts,
    hasMore,
    initialSearch,
    loading,
    settings,
    tabs,
    totalGridAttributes,
    onAdd,
    isLoading,
    disabled,
    onAll,
    onExport,
    uploadInventory,
    uploadShopifyProductPrice,
    uploadShopifyProductTag,
    uploadProductBulkPrice,
    onFetchMore,
    onFilterChange,
    onSearchChange,
    onTabChange,
    onTabDelete,
    onTabSave,
    onUpdateListSettings,
    syncInventory,
    ...listProps
  } = props;
  const intl = useIntl();
  const csvPriceInputAnchor = React.createRef<HTMLInputElement>();
  const csvBulkInputAnchor = React.createRef<HTMLInputElement>();
  const csvTagInputAnchor = React.createRef<HTMLInputElement>();
  const csvInventoryInputAnchor = React.createRef<HTMLInputElement>();
  const handlePriceInputAnchor = () => csvPriceInputAnchor.current.click();
  const handleTagInputAnchor = () => csvTagInputAnchor.current.click();
  const handleBulkInputAnchor = () => csvBulkInputAnchor.current.click();
  const handleInventoryInputAnchor = () =>
    csvInventoryInputAnchor.current.click();

  const classes = useStyles(props);

  const handleSave = (columns: ProductListColumns[]) =>
    onUpdateListSettings("columns", columns);

  const filterStructure = createFilterStructure(intl, filterOpts);
  const [loaderId, setLoaderId] = useState("");

  const columns: ColumnPickerChoice[] = [
    {
      label: intl.formatMessage({
        defaultMessage: "Published",
        description: "product status"
      }),
      value: "isPublished" as ProductListColumns
    },
    {
      label: intl.formatMessage({
        defaultMessage: "Price",
        description: "product price"
      }),
      value: "price" as ProductListColumns
    },
    {
      label: intl.formatMessage({
        defaultMessage: "Type",
        description: "product type"
      }),
      value: "productType" as ProductListColumns
    },
    ...availableInGridAttributes.map(attribute => ({
      label: attribute.name,
      value: `attribute:${attribute.id}`
    }))
  ];

  const shopifyTagChangeHandler = e => {
    setLoaderId("menu");
    const file = e.target.files[0];
    if (!file) {
      return;
    }
    uploadShopifyProductTag(file);
    e.target.value = "";
  };

  const shopifyPriceChangeHandler = e => {
    setLoaderId("menu");
    const file = e.target.files[0];
    if (!file) {
      return;
    }
    uploadShopifyProductPrice(file);
    e.target.value = "";
  };

  const bulkPriceChangeHandler = e => {
    setLoaderId("bulkPrice");
    const file = e.target.files[0];
    if (!file) {
      return;
    }
    uploadProductBulkPrice(file);
    e.target.value = "";
  };

  const inventoryChangeHandler = e => {
    setLoaderId("uploadInventory");
    const file = e.target.files[0];
    if (!file) {
      return;
    }
    uploadInventory(file);
    e.target.value = "";
  };

  return (
    <Container>
      <PageHeader title={intl.formatMessage(sectionNames.products)}>
        <ColumnPicker
          // className={classes.columnPicker}
          columns={columns}
          defaultColumns={defaultSettings.columns}
          hasMore={hasMore}
          loading={loading}
          initialColumns={settings.columns}
          total={
            columns.length -
            availableInGridAttributes.length +
            totalGridAttributes
          }
          onFetchMore={onFetchMore}
          onSave={handleSave}
        />
        <Button
          onClick={handleInventoryInputAnchor}
          color="secondary"
          variant="outlined"
          data-test="upload-inventory"
          disabled={
            isLoading && loaderId === "uploadInventory" ? true : disabled
          }
          className={classes.btn}
          data-test="add-product"
          disabled={disabled}
        >
          {isLoading && loaderId === "uploadInventory" ? (
            <div className={classes.colSpinner}>
              <CircularProgress size={22} />
            </div>
          ) : (
            <FormattedMessage
              defaultMessage="Upload Inventory"
              description="button"
              id="upload_inventory"
            />
          )}
        </Button>
        <Button
          onClick={handleBulkInputAnchor}
          color="secondary"
          variant="outlined"
          data-test="update-price"
          disabled={isLoading && loaderId === "bulkPrice" ? true : disabled}
          className={classes.btn}
          style={{ display: "flex", marginLeft: "16px", width: "10rem" }}
        >
          {isLoading && loaderId === "bulkPrice" ? (
            <div className={classes.colSpinner}>
              <CircularProgress size={22} />
            </div>
          ) : (
            <FormattedMessage
              defaultMessage="Update Price"
              description="button"
              id="update_price"
            />
          )}
        </Button>
        <Button
          onClick={onAdd}
          color="primary"
          variant="contained"
          data-test="add-product"
          style={{ margin: "0 16px" }}
        >
          <FormattedMessage
            defaultMessage="Create Product"
            description="button"
            id="create_product"
          />
        </Button>
        {isLoading && loaderId === "menu" ? (
          <div className={classes.colSpinner}>
            <CircularProgress size={22} />
          </div>
        ) : (
          <CardMenu
            menuItems={[
              {
                label: intl.formatMessage({
                  defaultMessage: "Export Products",
                  description: "export products to csv file, button",
                  id: "export_products"
                }),
                onSelect: onExport,
                testId: "export"
              },
              {
                label: intl.formatMessage({
                  defaultMessage: "Sync Inventory",
                  description: "Sync Inventory, button",
                  id: "sync_inventory"
                }),
                onSelect: syncInventory,
                testId: "sync-inventory"
              },
              {
                label: intl.formatMessage({
                  defaultMessage: "Upload Shopify Product Price",
                  description: "upload shopify price csv file, button",
                  id: "upload_shopify_price"
                }),
                onSelect: handlePriceInputAnchor,
                testId: "shopify_price"
              },
              {
                label: intl.formatMessage({
                  defaultMessage: "Upload Shopify Product Tag",
                  description: "upload shopify tag csv file, button",
                  id: "upload_shopify_tag"
                }),
                onSelect: handleTagInputAnchor,
                testId: "shopify_tag"
              }
            ]}
            data-test="menu"
          />
        )}
      </PageHeader>
      <input
        className={classes.fileField}
        id="fileUploadInventory"
        onChange={inventoryChangeHandler}
        type="file"
        ref={csvInventoryInputAnchor}
      />
      <input
        className={classes.fileField}
        id="fileUploadPrice"
        onChange={shopifyPriceChangeHandler}
        type="file"
        ref={csvPriceInputAnchor}
      />
      <input
        className={classes.fileField}
        id="fileUploadPrice"
        onChange={bulkPriceChangeHandler}
        type="file"
        ref={csvBulkInputAnchor}
      />
      <input
        className={classes.fileField}
        id="fileUploadTag"
        onChange={shopifyTagChangeHandler}
        type="file"
        ref={csvTagInputAnchor}
      />
      <Card>
        <FilterBar
          currencySymbol={currencySymbol}
          currentTab={currentTab}
          initialSearch={initialSearch}
          onAll={onAll}
          onFilterChange={onFilterChange}
          onSearchChange={onSearchChange}
          onTabChange={onTabChange}
          onTabDelete={onTabDelete}
          onTabSave={onTabSave}
          tabs={tabs}
          allTabLabel={intl.formatMessage({
            defaultMessage: "All Products",
            description: "tab name",
            id: "all_products"
          })}
          filterStructure={filterStructure}
          searchPlaceholder={intl.formatMessage({
            defaultMessage: "Search Products...",
            id: "search_products"
          })}
        />
        <ProductList
          {...listProps}
          loading={loading}
          totalCount={totalCount}
          gridAttributes={gridAttributes}
          settings={settings}
          onUpdateListSettings={onUpdateListSettings}
        />
      </Card>
    </Container>
  );
};
ProductListPage.displayName = "ProductListPage";
export default ProductListPage;
