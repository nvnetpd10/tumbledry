import { Button } from "@material-ui/core";
import Card from "@material-ui/core/Card";
import CircularProgress from "@material-ui/core/CircularProgress";
import makeStyles from "@material-ui/core/styles/makeStyles";
import { ColumnPickerChoice } from "@saleor/components/ColumnPicker";
import Container from "@saleor/components/Container";
import FilterBar from "@saleor/components/FilterBar";
import PageHeader from "@saleor/components/PageHeader";
import { ProductReviewListColumns } from "@saleor/config";
import { sectionNames } from "@saleor/intl";
import {
  GridAttributes_availableInGrid_edges_node,
  GridAttributes_grid_edges_node
} from "@saleor/products/types/GridAttributes";
import { ProductReviews_productReviews_edges_node } from "@saleor/productsReview/types/ProductReviews";
import {
  FetchMoreProps,
  FilterPageProps,
  ListActions,
  PageListProps,
  SortPage
} from "@saleor/types";
import { ExecutionResult } from "graphql";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";

// import ProductReviewFilterInput from "@saleor/types/globalTypes";
import { ProductReviewsListUrlSortField } from "../../urls";
import ProductList from "../ProductList";
import {
  createFilterStructure,
  ProductReviewFilterKeys,
  ProductReviewListFilterOpts
} from "./filters";
// import { useProductReviewsAllQuery } from "@saleor/productsReview/queries";

export interface ProductListPageProps
  extends PageListProps<ProductReviewListColumns>,
  ListActions,
  FilterPageProps<ProductReviewFilterKeys, ProductReviewListFilterOpts>,
  FetchMoreProps,
  SortPage<ProductReviewsListUrlSortField> {
  activeAttributeSortId: string;
  totalCount: number;
  availableInGridAttributes: GridAttributes_availableInGrid_edges_node[];
  currencySymbol: string;
  gridAttributes: GridAttributes_grid_edges_node[];
  totalGridAttributes: number;
  // products: ProductList_products_edges_node[];
  productReviewsAll: ProductReviews_productReviews_edges_node[];
  onExport: () => void;
  openReviewUpdateDialog: (product: any) => void;
  uploadShopifyProductPrice: (file: File) => void;
  uploadShopifyProductTag: (file: File) => void;
  uploadProductReview: (file: File) => void;
  syncInventory: () => void;
  refetch: () => Promise<any>;
  reviewNode?: ProductReviews_productReviews_edges_node;
  editReview?: (any) => Promise<ExecutionResult<any>>;
  updateAdminReply?: (any) => Promise<ExecutionResult<any>>;
  deleteReview?: (any) => Promise<ExecutionResult<any>>;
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
    reviewCreate: {
      height: 37,
      marginLeft: theme.spacing(2)
    }
  }),
  { name: "ProductListPage" }
);

export const ProductListPage: React.FC<ProductListPageProps> = props => {
  const {
    currencySymbol,
    currentTab,
    defaultSettings,
    // gridAttributes,
    // availableInGridAttributes,

    filterOpts,
    hasMore,
    initialSearch,
    loading,
    settings,
    tabs,
    totalGridAttributes,
    onAdd,
    refetch,
    onAll,
    disabled,
    isLoading,
    onExport,
    uploadShopifyProductPrice,
    uploadShopifyProductTag,
    onFetchMore,
    onFilterChange,
    onSearchChange,
    onTabChange,
    onTabDelete,
    onTabSave,
    onUpdateListSettings,
    syncInventory,
    reviewNode,
    uploadProductReview,
    editReview,
    updateAdminReply,
    deleteReview,
    ...listProps
  } = props;
  const intl = useIntl();
  const csvPriceInputAnchor = React.createRef<HTMLInputElement>();
  const csvTagInputAnchor = React.createRef<HTMLInputElement>();
  const handlePriceInputAnchor = () => csvPriceInputAnchor.current.click();
  const handleTagInputAnchor = () => csvTagInputAnchor.current.click();
  const csvUploadReviewAnchor = React.createRef<HTMLInputElement>();
  const handleUploadReviewAnchor = () => csvUploadReviewAnchor.current.click();

  const classes = useStyles(props);

  const handleSave = (columns: ProductReviewListColumns[]) =>
    onUpdateListSettings("columns", columns);

  const filterStructure = createFilterStructure(intl, filterOpts);

  const changeHandler = e => {
    const file = e.target.files[0];
    if (!file) {
      return;
    }
    uploadProductReview(file);
    e.target.value = "";
  };

  const columns: ColumnPickerChoice[] = [
    {
      label: intl.formatMessage({
        defaultMessage: "Product",
        description: "product name",
        id: "product_name"
      }),
      value: "productName" as ProductReviewListColumns
    },
    {
      label: intl.formatMessage({
        defaultMessage: "Review",
        description: "product review",
        id: "product_review"
      }),
      value: "review" as ProductReviewListColumns
    },

    {
      label: intl.formatMessage({
        defaultMessage: "Rating",
        description: "product type",
        id: "product_type"
      }),
      value: "rating" as ProductReviewListColumns
    },
    {
      label: intl.formatMessage({
        defaultMessage: "Created",
        description: "product created",
        id: "product_created"
      }),
      value: "created" as ProductReviewListColumns
    },
    {
      label: intl.formatMessage({
        defaultMessage: "UserName",
        description: "product userName",
        id: "product_username"
      }),
      value: "userName" as ProductReviewListColumns
    }
    // {
    //   label: intl.formatMessage({
    //     defaultMessage: "isPublished",
    //     description: "product type"
    //   }),
    //   value: "isPublished" as ProductReviewListColumns
    // }
    // ...availableInGridAttributes.map(attribute => ({
    //   label: attribute.name,
    //   value: `attribute:${attribute.id}`
    // }))
  ];
  // export interface ProductReviewsProps {
  //   productId: string;
  // }

  // const ProductReviews= ({ })=> {
  //   const { data, refetch } = useProductReviewsAllQuery({int}){
  //     variables: {
  //       first: 100
  //     }
  //   });

  // const { data, refetch } = useProductReviewsAllQuery({
  //   // variables: {
  //   //   first: 100
  //   // }
  //   displayLoader: true
  //   // variables: queryVariables
  // });

  return (
    <Container>
      <PageHeader title={intl.formatMessage(sectionNames.productReview)}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }}
        >
          <Button
            onClick={handleUploadReviewAnchor}
            color="secondary"
            variant="outlined"
            data-test="upload-review"
            disabled={isLoading ? true : disabled}
            style={{ display: "flex", width: "10rem" }}
          >
            {isLoading ? (
              <div className={classes.colSpinner}>
                <CircularProgress size={22} />
              </div>
            ) : (
              <FormattedMessage
                defaultMessage="Upload Review"
                description="button"
                id="upload_review"
              />
            )}
          </Button>
          <a
            href="https://data.farziengineer.co/Review_upload_sample.csv"
            style={{
              textDecoration: "none"
            }}
          >
            Download Sample
          </a>
        </div>
        <Button
          onClick={onAdd}
          color="primary"
          variant="contained"
          data-test="add-review"
          className={classes.reviewCreate}
        >
          <FormattedMessage
            defaultMessage="Create Review"
            description="button"
            id="create_product"
          />
        </Button>
      </PageHeader>
      <input
        className={classes.fileField}
        id="fileUploadPrice"
        // onChange={event => uploadProductReview(event.target.files[0])}
        onChange={changeHandler}
        type="file"
        ref={csvUploadReviewAnchor}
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
            defaultMessage: "All Products Review",
            description: "tab name",
            id: "tab_name"
          })}
          filterStructure={filterStructure}
          searchPlaceholder={intl.formatMessage({
            defaultMessage: "Search Product Reviews...",
            id: "search_product_reviews"
          })}
        />
        {/* {data &&
          data.productReviewsAll?.edges
            ?.filter((item, index) => {
              return item;
              // return index < 2;
            })
            .map(edge => ( */}
        <ProductList
          {...listProps}
          // reviewNode={edge.node}
          editReview={editReview}
          updateAdminReply={updateAdminReply}
          deleteReview={deleteReview}
          refetch={refetch}
          reviewNode={reviewNode}
          // key={edge.node.id}
          loading={loading}
          // gridAttributes={gridAttributes}
          settings={settings}
          onUpdateListSettings={onUpdateListSettings}
        />
      </Card>
    </Container>
  );
};
ProductListPage.displayName = "ProductListPage";
export default ProductListPage;
