import { DialogContentText, IconButton } from "@material-ui/core";
import DeleteIcon from "@material-ui/icons/Delete";
import DeleteFilterTabDialog from "@saleor/components/DeleteFilterTabDialog";
import SaveFilterTabDialog, {
  SaveFilterTabDialogFormData
} from "@saleor/components/SaveFilterTabDialog";
import {
  DEFAULT_INITIAL_PAGINATION_DATA,
  defaultListSettings,
  ProductReviewListColumns
} from "@saleor/config";
// import useBackgroundTask from "@saleor/hooks/useBackgroundTask";
import useBulkActions from "@saleor/hooks/useBulkActions";
import useListSettings from "@saleor/hooks/useListSettings";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import usePaginator, {
  createPaginationState
} from "@saleor/hooks/usePaginator";
import useShop from "@saleor/hooks/useShop";
import { getStringOrPlaceholder, maybe } from "@saleor/misc";
// import ProductExportDialog from "@saleor/products/components/ProductExportDialog";
import {
  getAttributeIdFromColumnValue,
  isAttributeColumnValue
} from "@saleor/productsReview/components/ProductListPage/utils";
import {
  ProductReviews_productReviews_edges_node,
  ProductReviewsVariables
} from "@saleor/productsReview/types/ProductReviews";
import ActionDialog from "@saleor/components/ActionDialog";
import { ListViews } from "@saleor/types";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import createFilterHandlers from "@saleor/utils/handlers/filterHandlers";
import { getSortUrlVariables } from "@saleor/utils/sort";
import gql from "graphql-tag";
import React, { useState } from "react";
import { useMutation } from "react-apollo";
import { FormattedMessage, useIntl } from "react-intl";

import ProductListPage from "../../components/ProductListPage";
import { useProductReviewBulkDeleteMutation, useProductReviewCSV } from "../../mutations";
import {
  useAvailableInGridAttributesQuery,
  // useCountAllProducts,
  useProductReviewsAllQuery
} from "../../queries";
import {
  productAddUrl,
  productListUrl,
  ProductListUrlDialog,
  ProductListUrlQueryParams,
  ProductReviewsListUrlSortField,
  productUrl,
  reviewAddUrl
} from "../../urls";
import {
  areFiltersApplied,
  deleteFilterTab,
  getActiveFilters,
  getFilterOpts,
  getFilterQueryParam,
  getFilterTabs,
  getFilterVariables,
  saveFilterTab
} from "./filters";
import { getSortQueryVariables } from "./sort";
import ReviewUpdateDialog from "@saleor/components/ReviewUpdateDialog";
import { commonMessages } from "../../../intl";

interface ProductListProps {
  params: ProductListUrlQueryParams;
  refetch: () => Promise<any>;
  reviewNode?: ProductReviews_productReviews_edges_node;
  // editReview: (any) => Promise<ExecutionResult<any>>;
  // updateAdminReply: (any) => Promise<ExecutionResult<any>>;
  // deleteReview: (any) => Promise<ExecutionResult<any>>;
}

export const ProductList: React.FC<ProductListProps> = ({ params }) => {
  const navigate = useNavigator();
  const notify = useNotifier();
  const paginate = usePaginator();
  // const { queue } = useBackgroundTask();
  const shop = useShop();
  const { isSelected, listElements, reset, toggle, toggleAll } = useBulkActions();
  const canOpenBulkActionDialog = maybe(
    () => Array.isArray(params?.ids) ? params?.ids?.length : Object.values(params?.ids)?.length > 0
  );
  const { updateListSettings, settings } = useListSettings<
    ProductReviewListColumns
  >(ListViews.REVIEW_LIST);
  const intl = useIntl();

  const [isLoading, setIsLoading] = useState(false);

  const tabs = getFilterTabs();

  const [
    productReviewBulkDelete,
    productReviewBulkDeleteOpts
  ] = useProductReviewBulkDeleteMutation({
    onCompleted: data => {
      const errors = data?.productReviewBulkDelete?.errors;
      if (errors?.length === 0) {
        closeModal();
        notify({
          status: "success",
          text: intl.formatMessage(commonMessages.savedChanges)
        });
        reset();
        refetch();
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "bulk review delete failed",
            id: "bulk_review_delete_failed"
          })
        });
      }
    }
  });

  const currentTab =
    params.activeTab === undefined
      ? areFiltersApplied(params)
        ? tabs.length + 1
        : 0
      : parseInt(params.activeTab, 0);

  const [openModal, closeModal] = createDialogActionHandlers<
    ProductListUrlDialog,
    ProductListUrlQueryParams
  >(navigate, productListUrl, params);
  // const countAllProducts = useCountAllProducts({});
  const [
    changeFilters,
    resetFilters,
    handleSearchChange
  ] = createFilterHandlers({
    cleanupFn: reset,
    createUrl: productListUrl,
    getFilterQueryParam,
    navigate,
    params
  });

  const handleTabChange = (tab: number) => {
    reset();
    navigate(
      productListUrl({
        activeTab: tab.toString(),
        ...getFilterTabs()[tab - 1].data
      })
    );
  };

  const handleFilterTabDelete = () => {
    deleteFilterTab(currentTab);
    reset();
    navigate(productListUrl());
  };

  const handleFilterTabSave = (data: SaveFilterTabDialogFormData) => {
    saveFilterTab(data.name, getActiveFilters(params));
    handleTabChange(tabs.length + 1);
  };

  const handleSort = (
    field: ProductReviewsListUrlSortField,
    attributeId?: string
  ) =>
    navigate(
      productListUrl({
        ...params,
        ...getSortUrlVariables(field, params),
        attributeId,
        ...DEFAULT_INITIAL_PAGINATION_DATA
      })
    );

  const paginationState = createPaginationState(
    settings?.rowNumber,
    params,
    true //Third argument: incase to select item from last not first
  );
  const currencySymbol = maybe(() => shop.defaultCurrency, "USD");
  const sort = getSortQueryVariables(params);

  const editReviewMutation = gql`
    mutation ProductReviewEdit($id: ID!, $input: ProductReviewInput) {
      productReviewEdit(id: $id, input: $input) {
        productReview {
          id
        }
        errors {
          message
        }
      }
    }
  `;
  const deleteReviewMutation = gql`
    mutation ProductReviewDelete($id: ID!) {
      productReviewDelete(id: $id) {
        errors {
          message
        }
      }
    }
  `;
  const updateAdminReplyMutation = gql`
    mutation ProductReviewUpdateReply($id: ID!, $reply: String!) {
      productReviewUpdateReply(id: $id, reply: $reply) {
        productReview {
          id
        }
        errors {
          message
        }
      }
    }
  `;
  const [updateAdminReply] = useMutation(updateAdminReplyMutation);

  const [editReview] = useMutation(editReviewMutation);
  const [deleteReview] = useMutation(deleteReviewMutation);
  const [uploadProductReviewCSV] = useProductReviewCSV({
    onCompleted: (data: any) => {
      setIsLoading(false);
      const errors = data?.createReviewCsv?.createReviewError;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "csv file error",
            id: "csv_file_error"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Product Reviews uploaded Successfully",
            description: "csv file",
            id: "csv_file_success"
          })
        });
      }
      // setIsLoading(false);
    },
    onError: (err: any) => {
      setIsLoading(false);
    }
  });
  const queryVariables = React.useMemo<ProductReviewsVariables>(
    () => ({
      ...paginationState,
      filter: getFilterVariables(params),
      sort
    }),
    [params, settings?.rowNumber]
  );

  const { data, loading, refetch } = useProductReviewsAllQuery({
    // variables: {
    //   first: 100
    // }
    displayLoader: true,
    variables: queryVariables
  });

  const { loadNextPage, loadPreviousPage, pageInfo } = paginate(
    maybe(() => data.productReviewsAll.pageInfo),

    paginationState,
    params
  );
  const [reviewModal, setReviewModal] = useState(false);
  const [productData, setProductData] = React.useState<any>(null);
  const openReviewUpdateDialog = product => {
    setProductData(product);
    setReviewModal(true);
  };
  const closeReviewModal = () => {
    setReviewModal(false);
  };
  const attributes = useAvailableInGridAttributesQuery({
    variables: { first: 6, ids: filterColumnIds(settings?.columns) }
  });

  const filterOpts = getFilterOpts(params);

  function filterColumnIds(columns: ProductReviewListColumns[]) {
    return columns
      .filter(isAttributeColumnValue)
      .map(getAttributeIdFromColumnValue);
  }

  const handleProductReview = file => {
    setIsLoading(true);
    uploadProductReviewCSV({
      variables: {
        csv_file: file
      }
    });
  };

  return (
    <>
      <ProductListPage
        // reviewNode={edge.node}
        totalCount={data?.productReviewsAll?.totalCount}
        openReviewUpdateDialog={openReviewUpdateDialog}
        editReview={editReview}
        updateAdminReply={updateAdminReply}
        deleteReview={deleteReview}
        activeAttributeSortId={params.attributeId}
        sort={{
          asc: params.asc,
          sort: params.sort
        }}
        onSort={handleSort}
        availableInGridAttributes={maybe(
          () => attributes.data.availableInGrid.edges.map(edge => edge.node),
          []
        )}
        currencySymbol={currencySymbol}
        currentTab={currentTab}
        defaultSettings={defaultListSettings[ListViews.REVIEW_LIST]}
        filterOpts={filterOpts}
        gridAttributes={maybe(
          () => attributes.data.grid.edges.map(edge => edge.node),
          []
        )}
        totalGridAttributes={maybe(
          () => attributes.data.availableInGrid.totalCount,
          0
        )}
        settings={settings}
        loading={attributes.loading}
        hasMore={maybe(
          () => attributes.data.availableInGrid.pageInfo.hasNextPage,
          false
        )}
        onAdd={() => navigate(reviewAddUrl)}
        disabled={loading}
        productReviewsAll={maybe(() =>
          data?.productReviewsAll?.edges?.map(edge => edge.node)
        )}
        onFetchMore={() =>
          attributes.loadMore(
            (prev, next) => {
              if (
                prev.availableInGrid.pageInfo.endCursor ===
                next.availableInGrid.pageInfo.endCursor
              ) {
                return prev;
              }
              return {
                ...prev,
                availableInGrid: {
                  ...prev.availableInGrid,
                  edges: [
                    ...prev.availableInGrid.edges,
                    ...next.availableInGrid.edges
                  ],
                  pageInfo: next.availableInGrid.pageInfo
                }
              };
            },
            {
              after: attributes.data.availableInGrid.pageInfo.endCursor
            }
          )
        }
        isLoading={isLoading}
        onNextPage={loadNextPage}
        refetch={refetch}
        onPreviousPage={loadPreviousPage}
        onUpdateListSettings={updateListSettings}
        pageInfo={pageInfo}
        onRowClick={id => () => navigate(productUrl(id), false, true)}
        onAll={resetFilters}
        toolbar={
          <>
            <IconButton
              color="primary"
              onClick={() =>
                openModal("delete", {
                  ids: listElements
                })
              }
            >
              <DeleteIcon />
            </IconButton>
          </>
        }
        isChecked={isSelected}
        selected={listElements.length}
        toggle={toggle}
        toggleAll={toggleAll}
        onSearchChange={handleSearchChange}
        onFilterChange={changeFilters}
        onTabSave={() => openModal("save-search")}
        onTabDelete={() => openModal("delete-search")}
        onTabChange={handleTabChange}
        initialSearch={params.query || ""}
        tabs={getFilterTabs().map(tab => tab.name)}
        onExport={() => openModal("export")}
        uploadProductReview={handleProductReview}
      />
      {React.useMemo(
        () => (
          <ReviewUpdateDialog
            onClose={closeReviewModal}
            variant="default"
            open={reviewModal}
            title="Hello"
            maxWidth="sm"
            productData={productData}
            refetch={refetch}
          />
        ),
        [productData, reviewModal]
      )}
      <SaveFilterTabDialog
        open={params.action === "save-search"}
        confirmButtonState="default"
        onClose={closeModal}
        onSubmit={handleFilterTabSave}
      />
      <DeleteFilterTabDialog
        open={params.action === "delete-search"}
        confirmButtonState="default"
        onClose={closeModal}
        onSubmit={handleFilterTabDelete}
        tabName={getStringOrPlaceholder(tabs[currentTab - 1]?.name)}
      />
      {/* ))} */}
      <ActionDialog
        open={params.action === "delete" && canOpenBulkActionDialog}
        confirmButtonState={productReviewBulkDeleteOpts.status}
        onClose={closeModal}
        onConfirm={() =>
          productReviewBulkDelete({
            variables: {
              ids: Array.isArray(params.ids)
                ? params.ids
                : [params.ids]
            }
          })
        }
        title={intl.formatMessage({
          defaultMessage: "Delete Reviews",
          description: "dialog header"
        })}
        variant="delete"
      >
        {canOpenBulkActionDialog && (
          <DialogContentText>
            <FormattedMessage
              defaultMessage="{counter,plural,one{Are you sure you want to delete this review?} other{Are you sure you want to delete {displayQuantity} reviews?}}"
              description="dialog content"
              values={{
                counter: maybe(() => Array.isArray(params.ids) ? params.ids.length : 1),
                displayQuantity: <strong>{Array.isArray(params.ids) ? params.ids.length : 1}</strong>
              }}
            />
          </DialogContentText>
        )}
      </ActionDialog>
      {/* <ActionDialog
        open={params.action === "publish"}
        // confirmButtonState={productBulkPublishOpts.status}
        onClose={closeModal}
        // onConfirm={() =>
        //   productBulkPublish({
        //     variables: {
        //       ids: params.ids,
        //       isPublished: true
        //     }
        //   })
        // }
        title={intl.formatMessage({
          defaultMessage: "Publish Products",
          description: "dialog header"
        })}
      >
        <DialogContentText>
          <FormattedMessage
            defaultMessage="{counter,plural,one{Are you sure you want to publish this product?} other{Are you sure you want to publish {displayQuantity} products?}}"
            description="dialog content"
            values={{
              counter: maybe(() => params.ids.length),
              displayQuantity: <strong>{maybe(() => params.ids.length)}</strong>
            }}
          />
        </DialogContentText>
      </ActionDialog> */}
      {/* <ActionDialog
        open={params.action === "unpublish"}
        // confirmButtonState={productBulkPublishOpts.status}
        onClose={closeModal}
        // onConfirm={() =>
        //   productBulkPublish({
        //     variables: {
        //       ids: params.ids,
        //       isPublished: false
        //     }
        //   })
        // }
        title={intl.formatMessage({
          defaultMessage: "Unpublish Products",
          description: "dialog header"
        })}
      >
        <DialogContentText>
          <FormattedMessage
            defaultMessage="{counter,plural,one{Are you sure you want to unpublish this product?} other{Are you sure you want to unpublish {displayQuantity} products?}}"
            description="dialog content"
            values={{
              counter: maybe(() => params.ids.length),
              displayQuantity: <strong>{maybe(() => params.ids.length)}</strong>
            }}
          />
        </DialogContentText>
      </ActionDialog> */}
    </>
  );
};
export default ProductList;
