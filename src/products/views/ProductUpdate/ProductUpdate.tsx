import placeholderImg from "@assets/images/placeholder255x255.png";
import DialogContentText from "@material-ui/core/DialogContentText";
import IconButton from "@material-ui/core/IconButton";
import DeleteIcon from "@material-ui/icons/Delete";
import ActionDialog from "@saleor/components/ActionDialog";
import AssignProductDialog from "@saleor/components/AssignProductDialog";
import NotFoundPage from "@saleor/components/NotFoundPage";
import { WindowTitle } from "@saleor/components/WindowTitle";
import { DEFAULT_INITIAL_SEARCH_DATA } from "@saleor/config";
import useBulkActions from "@saleor/hooks/useBulkActions";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import useOnSetDefaultVariant from "@saleor/hooks/useOnSetDefaultVariant";
import useShop from "@saleor/hooks/useShop";
import useStateFromProps from "@saleor/hooks/useStateFromProps";
import { commonMessages } from "@saleor/intl";
import {
  useProductDeleteMutation,
  useProductDuplicate,
  useProductImageCreateMutation,
  useProductImageDeleteMutation,
  useProductImagesReorder,
  useProductSetAvailabilityForPurchase,
  useProductUpdateMutation,
  useProductVariantBulkDeleteMutation,
  useProductVariantReorderMutation,
  useSimpleProductUpdateMutation
} from "@saleor/products/mutations";
import useCategorySearch from "@saleor/searches/useCategorySearch";
import useCollectionSearch from "@saleor/searches/useCollectionSearch";
import useProductSearch from "@saleor/searches/useProductSearch";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import createMetadataUpdateHandler from "@saleor/utils/handlers/metadataUpdateHandler";
import {
  useMetadataUpdate,
  usePrivateMetadataUpdate
} from "@saleor/utils/metadata/updateMetadata";
import { useWarehouseList } from "@saleor/warehouses/queries";
import { warehouseAddPath } from "@saleor/warehouses/urls";
import React, { useEffect, useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";

import {
  getMetaDataValue,
  getMutationState,
  isJson,
  maybe,
  parseJson
} from "../../../misc";
import ProductUpdatePage from "../../components/ProductUpdatePage";
import InvalidId from "../../../components/InvalidId";
import { useProductDetails, useProductReviewsQuery } from "../../queries";
import { ProductImageCreateVariables } from "../../types/ProductImageCreate";
import { ProductUpdate as ProductUpdateMutationResult } from "../../types/ProductUpdate";
import {
  productImageUrl,
  productListUrl,
  productUrl,
  ProductUrlDialog,
  ProductUrlQueryParams,
  productVariantAddUrl,
  productVariantCreatorUrl,
  productVariantEditUrl
} from "../../urls";
import {
  createImageReorderHandler,
  createImageUploadHandler,
  createUpdateHandler,
  createVariantReorderHandler
} from "./handlers";
import { useProductReviewsDelete } from "../../mutations";
import { ReviewSort } from "@saleor/types/globalTypes";
import { ReorderEvent } from "../../../types";

interface ProductUpdateProps {
  id: string;
  params: ProductUrlQueryParams;
}

export const ProductUpdate: React.FC<ProductUpdateProps> = ({ id, params }) => {
  const navigate = useNavigator();
  const notify = useNotifier();
  const { isSelected, listElements, reset, toggle, toggleAll } = useBulkActions(
    params.ids
  );
  // for related products
  const {
    reset: relatedProdReset,
    isSelected: isSelectedRelatedProd,
    listElements: selectedListElements,
    toggle: relatedProdToggle,
    toggleAll: relatedProdToggleAll
  } = useBulkActions();

  // console.log("useBulkActions==", useBulkActions(params.ids));

  const {
    reset: betterTogetherProdReset,
    isSelected: isSelectedBetterTogetherProd,
    listElements: selectedBetterTogetherListElements,
    toggle: betterTogetherProdToggle,
    toggleAll: betterTogetherProdToggleAll
  } = useBulkActions();
  const [selectSort, setSelectSort] = React.useState(ReviewSort.NEWEST);

  const intl = useIntl();
  const {
    loadMore: loadMoreCategories,
    search: searchCategories,
    result: searchCategoriesOpts
  } = useCategorySearch({
    variables: DEFAULT_INITIAL_SEARCH_DATA
  });
  const {
    loadMore: loadMoreCollections,
    search: searchCollections,
    result: searchCollectionsOpts
  } = useCollectionSearch({
    variables: {
      after: null,
      first: 100,
      query: ""
    }
  });
  const warehouses = useWarehouseList({
    displayLoader: true,
    variables: {
      first: 50
    }
  });
  const shop = useShop();
  const [updateMetadata] = useMetadataUpdate({});
  const [updatePrivateMetadata] = usePrivateMetadataUpdate({});

  // this is product details data
  const { data, loading, refetch } = useProductDetails({
    displayLoader: true,
    variables: {
      id
    }
  });

  const {
    data: reviewsData,
    loading: reviewsLoader,
    refetch: reviewsRefetch
  } = useProductReviewsQuery({
    displayLoader: true,
    variables: {
      product: id,
      sort: selectSort
    }
  });

  const handleUpdate = (data: ProductUpdateMutationResult) => {
    if (data.productUpdate.errors.length === 0) {
      notify({
        status: "success",
        text: intl.formatMessage(commonMessages.savedChanges)
      });
    }
  };
  const [updateProduct, updateProductOpts] = useProductUpdateMutation({
    onCompleted: handleUpdate
  });
  const [
    updateSimpleProduct,
    updateSimpleProductOpts
  ] = useSimpleProductUpdateMutation({
    onCompleted: handleUpdate
  });

  const [
    reorderProductImages,
    reorderProductImagesOpts
  ] = useProductImagesReorder({});

  const [deleteProduct, deleteProductOpts] = useProductDeleteMutation({
    onCompleted: (data: any) => {
      const errors = data?.productDelete?.errors;
      if (errors?.length === 0) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Product removed",
            id: "product_removed_success"
          })
        });
        navigate(productListUrl());
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            id: "product_removed_failed"
          })
        });
      }
    }
  });
  const [
    deleteProductReviewByProductId,
    deleteProductReviewByProductIdOpts
  ] = useProductReviewsDelete({
    onCompleted: (data: any) => {
      // setIsLoading(false);
      const errors = data?.deleteProductReviewByProductId?.productReviewErrors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "bulk review delete failed",
            id: "bulk_review_delete_failed"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Product Reviews Deleted Successfully",
            description: "bulk review delete success",
            id: "bulk_review_delete_success"
          })
        });
        reviewsRefetch();
      }
      closeModal();
    }
  });

  const [
    createProductImage,
    createProductImageOpts
  ] = useProductImageCreateMutation({
    onCompleted: data => {
      const imageError = data.productImageCreateV2.errors.find(
        error => error.field === ("image" as keyof ProductImageCreateVariables)
      );
      if (imageError) {
        notify({
          status: "error",
          text: intl.formatMessage(commonMessages.somethingWentWrong)
        });
      }
    }
  });

  const [deleteProductImage] = useProductImageDeleteMutation({
    onCompleted: () =>
      notify({
        status: "success",
        text: intl.formatMessage(commonMessages.savedChanges)
      })
  });

  const [
    bulkProductVariantDelete,
    bulkProductVariantDeleteOpts
  ] = useProductVariantBulkDeleteMutation({
    onCompleted: data => {
      if (data.productVariantBulkDelete.errors.length === 0) {
        closeModal();
        reset();
        refetch();
      }
    }
  });

  const handleRefetch = () => {
    refetch();
  };

  const [
    setProductAvailability,
    productAvailabilityOpts
  ] = useProductSetAvailabilityForPurchase({
    onCompleted: data => {
      const errors = data?.productSetAvailabilityForPurchase?.errors;
      if (errors?.length === 0) {
        const updatedProduct = data?.productSetAvailabilityForPurchase?.product;
        setProduct(product => ({
          ...product,
          availableForPurchase: updatedProduct.availableForPurchase,
          isAvailableForPurchase: updatedProduct.isAvailableForPurchase
        }));
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Product availability updated",
            description: "snackbar text",
            id: "snackbar_text"
          })
        });
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "update failed",
            id: "update_failed"
          })
        });
      }
    }
  });
  const [productDuplicate] = useProductDuplicate({
    onCompleted: (data: any) => {
      const errors = data?.productDuplicate?.productErrors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "duplicate error",
            id: "product_duplicate_failed"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Duplicate product created!",
            description: "duplicate create",
            id: "product_duplicate_success"
          })
        });
      }
    }
  });
  const handleProductDuplicate = (id: string) => {
    productDuplicate({
      variables: {
        productId: id
      }
    });
  };
  const [openModal, closeModal] = createDialogActionHandlers<
    ProductUrlDialog,
    ProductUrlQueryParams
  >(navigate, params => productUrl(id, params), params);

  const handleBack = () => navigate(productListUrl(), false, true);

  const [product, setProduct] = useStateFromProps(data?.product);

  const handleVariantAdd = () => navigate(productVariantAddUrl(id));

  const handleImageDelete = (id: string) => () =>
    deleteProductImage({ variables: { id } });
  const handleImageEdit = (imageId: string) => () =>
    navigate(productImageUrl(id, imageId));
  const handleSubmit = createMetadataUpdateHandler(
    product,
    createUpdateHandler(
      product,
      variables => updateProduct({ variables }),
      variables => updateSimpleProduct({ variables }),
      variables => setProductAvailability({ variables })
    ),
    variables => updateMetadata({ variables }),
    variables => updatePrivateMetadata({ variables })
  );
  const handleImageUpload = createImageUploadHandler(id, variables =>
    createProductImage({ variables })
  );
  const handleImageReorder = createImageReorderHandler(product, variables =>
    reorderProductImages({ variables })
  );

  const [
    reorderProductVariants,
    reorderProductVariantsOpts
  ] = useProductVariantReorderMutation({});

  const handleVariantReorder = createVariantReorderHandler(product, variables =>
    reorderProductVariants({ variables })
  );

  const {
    loadMore: loadMoreProducts,
    search: searchProducts,
    result
  } = useProductSearch({
    variables: DEFAULT_INITIAL_SEARCH_DATA
  });
  const productRelatedData = result?.data?.search;
  // console.log("productRelatedData===", productRelatedData);
  // console.log("result", result);
  // const productListing = useProductListingQuery({
  //   displayLoader: true
  // });
  // const productDataForRelatedProd = productListing?.data?.products;
  const [relatedProduct, setRelatedProduct] = useState<any>(null);
  const [betterTogether, setBetterTogether] = useState<any>(null);
  const [popUp, setPopUp] = useState<string>("");
  const disableFormSave =
    createProductImageOpts.loading ||
    deleteProductOpts.loading ||
    reorderProductImagesOpts.loading ||
    updateProductOpts.loading ||
    productAvailabilityOpts.loading ||
    reorderProductVariantsOpts.loading ||
    loading;

  const formTransitionState = getMutationState(
    updateProductOpts.called || updateSimpleProductOpts.called,
    updateProductOpts.loading || updateSimpleProductOpts.loading,
    maybe(() => updateProductOpts.data.productUpdate.errors),
    maybe(() => updateSimpleProductOpts.data.productUpdate.errors),
    maybe(() => updateSimpleProductOpts.data.productVariantUpdate.errors)
  );

  const categories = maybe(
    () => searchCategoriesOpts.data.search.edges,
    []
  ).map(edge => edge.node);
  const collections = maybe(
    () => searchCollectionsOpts.data.search.edges,
    []
  ).map(edge => edge.node);
  const errors = [
    ...maybe(() => updateProductOpts.data.productUpdate.errors, []),
    ...maybe(() => updateSimpleProductOpts.data.productUpdate.errors, [])
  ];
  const onSetDefaultVariant = useOnSetDefaultVariant(
    product ? product.id : null,
    null
  );
  // useffect - to make query if related product updated
  useEffect(() => {
    if (product?.id && relatedProduct) {
      updateMetadata({
        variables: {
          id: product?.id,
          input: [
            { key: "related_products", value: JSON.stringify(relatedProduct) }
          ],
          keysToDelete: []
        }
      });
      if (popUp === "add") {
        notify({
          status: "success",
          text: intl.formatMessage(commonMessages.add)
        });
      }
      if (popUp === "remove") {
        notify({
          status: "success",
          text: intl.formatMessage(commonMessages.remove)
        });
      }
    }
  }, [relatedProduct]);

  useEffect(() => {
    if (product?.id && betterTogether) {
      updateMetadata({
        variables: {
          id: product?.id,
          input: [
            { key: "better_together", value: JSON.stringify(betterTogether) }
          ],
          keysToDelete: []
        }
      });
      if (popUp === "add") {
        notify({
          status: "success",
          text: intl.formatMessage(commonMessages.add)
        });
      }
      if (popUp === "remove") {
        notify({
          status: "success",
          text: intl.formatMessage(commonMessages.remove)
        });
      }
    }
  }, [betterTogether])


  // updating the relatedproduct array
  const submitRelatedProduct = products => {
    const productList = Array.isArray(products) ? products.map(prod => ({ id: prod?.id, name: prod?.name })) : []
    setRelatedProduct([...productList]);
    setPopUp("add");
    closeModal();
  };

  // updating the betterTogether array
  const submitBetterTogether = products => {
    // console.log("better_together_products", products);
    setBetterTogether([...products]);
    setPopUp("add");
    closeModal();
  };
  // console.log("relatedProduct", relatedProduct);

  // retrieving and parsing
  const relatedProdResult =
    product?.metadata &&
    getMetaDataValue(product?.metadata, "related_products") &&
    parseJson(getMetaDataValue(product?.metadata, "related_products"));

  const selectedRelatedProd = Array.isArray(relatedProdResult)
    ? relatedProdResult
    : [];

  const unAssignRelatedProduct = prodId => {
    const result = selectedRelatedProd.filter(item => item.id !== prodId);
    setRelatedProduct([...result]);
    setPopUp("remove");
  };
  const unAssignSelectedRelatedProd = idList => {
    const result = selectedRelatedProd.filter(
      item => !idList.includes(item.id)
    );
    setRelatedProduct([...result]);
    setPopUp("remove");
  };

  const betterTogetherProdResult =
    product?.metadata &&
    getMetaDataValue(product?.metadata, "better_together") &&
    parseJson(getMetaDataValue(product?.metadata, "better_together"));

  const selectedBetterTogetherProd = Array.isArray(betterTogetherProdResult)
    ? betterTogetherProdResult
    : [];

  const unAssignBetterTogetherProduct = prodId => {
    const result = selectedBetterTogetherProd.filter(
      item => item.id !== prodId
    );
    // console.log("result===", result);
    setBetterTogether([...result]);
    setPopUp("remove");
  };
  const unAssignselectedBetterTogetherProd = idList => {
    const result = selectedBetterTogetherProd.filter(
      item => !idList.includes(item.id)
    );
    setBetterTogether([...result]);
    setPopUp("remove");
  };

  const onRelatedProductReorder = ({ newIndex, oldIndex }: ReorderEvent) => {
    [selectedRelatedProd[newIndex], selectedRelatedProd[oldIndex]] = [selectedRelatedProd[oldIndex], selectedRelatedProd[newIndex]]
    setRelatedProduct([...selectedRelatedProd])
  }

  if (product === null) {
    return <InvalidId onBack={handleBack} />;
  }

  return (
    <>
      <WindowTitle title={maybe(() => data.product.name)} />
      <ProductUpdatePage
        id={id}
        categories={categories}
        onRelatedProductReorder={onRelatedProductReorder}
        collections={collections}
        defaultWeightUnit={shop?.defaultWeightUnit}
        disabled={disableFormSave}
        onSetDefaultVariant={onSetDefaultVariant}
        errors={errors}
        refetchProduct={handleRefetch}
        fetchCategories={searchCategories}
        fetchCollections={searchCollections}
        saveButtonBarState={formTransitionState}
        images={maybe(() => data.product.images)}
        slug={maybe(() => product.slug)}
        header={maybe(() => product.name)}
        placeholderImage={placeholderImg}
        unAssignRelatedProduct={unAssignRelatedProduct}
        unAssignBetterTogetherProduct={unAssignBetterTogetherProduct}
        product={product}
        warehouses={
          warehouses.data?.warehouses.edges.map(edge => edge.node) || []
        }
        selectSort={selectSort}
        setSelectSort={setSelectSort}
        reviewsData={reviewsData}
        reviewsRefetch={reviewsRefetch}
        reviewsLoader={reviewsLoader}
        handleProductDuplicate={handleProductDuplicate}
        taxTypes={data?.taxTypes}
        variants={maybe(() => product.variants)}
        onBack={handleBack}
        onDelete={() => openModal("remove")}
        onReviewsDelete={() => openModal("delete-reviews")}
        onImageReorder={handleImageReorder}
        onSubmit={handleSubmit}
        onWarehouseConfigure={() => navigate(warehouseAddPath)}
        onVariantAdd={handleVariantAdd}
        onVariantsAdd={() => navigate(productVariantCreatorUrl(id))}
        onVariantShow={variantId => () =>
          navigate(productVariantEditUrl(product.id, variantId))}
        onVariantReorder={handleVariantReorder}
        onImageUpload={handleImageUpload}
        onImageEdit={handleImageEdit}
        onImageDelete={handleImageDelete}
        toolbar={
          <IconButton
            color="primary"
            onClick={() =>
              openModal("remove-variants", {
                ids: listElements
              })
            }
          >
            <DeleteIcon />
          </IconButton>
        }
        isChecked={isSelected}
        selected={listElements.length}
        toggle={toggle}
        toggleAll={toggleAll}
        fetchMoreCategories={{
          hasMore: maybe(
            () => searchCategoriesOpts.data.search.pageInfo.hasNextPage
          ),
          loading: searchCategoriesOpts.loading,
          onFetchMore: loadMoreCategories
        }}
        fetchMoreCollections={{
          hasMore: maybe(
            () => searchCollectionsOpts.data.search.pageInfo.hasNextPage
          ),
          loading: searchCollectionsOpts.loading,
          onFetchMore: loadMoreCollections
        }}
        selectedRelatedProd={selectedRelatedProd}
        onProductAssign={() => openModal("assign-product")}
        onBetterTogetherAssign={() => openModal("assign-better-together")}
        openModalControl={openModal}
        isSelectedRelatedProd={isSelectedRelatedProd}
        selectedListElements={selectedListElements}
        relatedProdToggle={relatedProdToggle}
        relatedProdToggleAll={relatedProdToggleAll}
        isSelectedBetterTogetherProd={isSelectedBetterTogetherProd}
        selectedBetterTogetherListElements={selectedBetterTogetherListElements}
        selectedBetterTogetherProd={selectedBetterTogetherProd}
        betterTogetherProdToggle={betterTogetherProdToggle}
        betterTogetherProdToggleAll={betterTogetherProdToggleAll}
      />

      <AssignProductDialog
        hasMore={productRelatedData?.pageInfo.hasNextPage}
        open={params.action === "assign-product"}
        onFetch={searchProducts}
        onFetchMore={loadMoreProducts}
        loading={result.loading}
        onClose={closeModal}
        onSubmit={submitRelatedProduct}
        products={maybe(() =>
          productRelatedData.edges
            .map(edge => edge.node)
            .filter(suggestedProduct => suggestedProduct.id)
            .filter(item => item?.isPublished)
        )}
        selectedItems={maybe(
          () => selectedRelatedProd?.map(prod => prod),
          []
        )}
      />

      <AssignProductDialog
        hasMore={productRelatedData?.pageInfo.hasNextPage}
        open={params.action === "assign-better-together"}
        onFetch={searchProducts}
        onFetchMore={loadMoreProducts}
        loading={result.loading}
        onClose={closeModal}
        onSubmit={submitBetterTogether}
        products={maybe(() =>
          productRelatedData.edges
            .map(edge => edge.node)
            .filter(suggestedProduct => suggestedProduct.id)
            .filter(item => item?.isPublished)
        )}
        selectedItems={maybe(
          () => selectedBetterTogetherProd?.map(prod => prod),
          []
        )}
      />

      <ActionDialog
        // confirmButtonState={unassignProductOpts.status}
        onClose={closeModal}
        onConfirm={() => {
          unAssignSelectedRelatedProd(params.ids);
          relatedProdReset();
          closeModal();
        }}
        open={params.action === "unassign"}
        title={intl.formatMessage({
          defaultMessage: "Unassign products",
          description: "dialog title",
          id: "unassign_products"
        })}
      >
        <DialogContentText>
          <FormattedMessage
            defaultMessage="{counter,plural,one{Are you sure you want to unassign this product from related products?} other{Are you sure you want to unassign {displayQuantity} products from related products?}}"
            id="unassign_product"
            values={{
              counter: maybe(() => params.ids.length),
              displayQuantity: <strong>{maybe(() => params.ids.length)}</strong>
            }}
          />
        </DialogContentText>
      </ActionDialog>

      <ActionDialog
        // confirmButtonState={unassignProductOpts.status}
        onClose={closeModal}
        onConfirm={() => {
          unAssignselectedBetterTogetherProd(params.ids);
          betterTogetherProdReset();
          closeModal();
        }}
        open={params.action === "unassign-better-together"}
        title={intl.formatMessage({
          defaultMessage: "Unassign products",
          description: "dialog title",
          id: "unassign_products"
        })}
      >
        <DialogContentText>
          <FormattedMessage
            defaultMessage="{counter,plural,one{Are you sure you want to unassign this product from better together?} other{Are you sure you want to unassign {displayQuantity} products from better together?}}"
            id="unassign_product"
            values={{
              counter: maybe(() => params.ids.length),
              displayQuantity: <strong>{maybe(() => params.ids.length)}</strong>
            }}
          />
        </DialogContentText>
      </ActionDialog>
      {/* <ActionDialog
        // confirmButtonState={unassignProductOpts.status}
        onClose={closeModal}
        onConfirm={() => {
          unAssignselectedBetterTogetherProd(params.ids);
          betterTogetherProdReset();
          closeModal();
        }}
        open={params.action === "unassign"}
        title={intl.formatMessage({
          defaultMessage: "Unassign products",
          description: "dialog title",
          id: "unassign_products"
        })}
      >
        <DialogContentText>
          <FormattedMessage
            defaultMessage="{counter,plural,one{Are you sure you want to unassign this product?} other{Are you sure you want to unassign {displayQuantity} products?}}"
            values={{
              counter: maybe(() => params.ids.length),
              displayQuantity: <strong>{maybe(() => params.ids.length)}</strong>
            }}
          />
        </DialogContentText>
      </ActionDialog> */}
      <ActionDialog
        open={params.action === "remove"}
        onClose={closeModal}
        confirmButtonState={deleteProductOpts.status}
        onConfirm={() => deleteProduct({ variables: { id } })}
        variant="delete"
        title={intl.formatMessage({
          defaultMessage: "Delete Product",
          description: "dialog header",
          id: "dialog_header"
        })}
      >
        <DialogContentText>
          <FormattedMessage
            defaultMessage="Are you sure you want to delete {name}?"
            description="delete product"
            id="delete_product"
            values={{
              name: product ? product.name : undefined
            }}
          />
        </DialogContentText>
      </ActionDialog>
      <ActionDialog
        open={params.action === "delete-reviews"}
        onClose={closeModal}
        confirmButtonState={deleteProductReviewByProductIdOpts.status}
        onConfirm={() => {
          deleteProductReviewByProductId({
            variables: {
              productId: id
            }
          });
        }}
        variant="delete"
        title={intl.formatMessage({
          defaultMessage: "Delete Reviews",
          description: "dialog header",
          id: "delete_reviews"
        })}
      >
        <DialogContentText>
          <FormattedMessage
            defaultMessage="Are you sure you want to delete all the reviews of {name} permanently?"
            description="delete reviews"
            id="delete_reviews"
            values={{
              name: <strong>{product ? product.name : undefined}</strong>
            }}
          />
        </DialogContentText>
      </ActionDialog>
      <ActionDialog
        open={params.action === "remove-variants"}
        onClose={closeModal}
        confirmButtonState={bulkProductVariantDeleteOpts.status}
        onConfirm={() =>
          bulkProductVariantDelete({
            variables: {
              ids: params.ids
            }
          })
        }
        variant="delete"
        title={intl.formatMessage({
          defaultMessage: "Delete Product Variants",
          description: "dialog header",
          id: "dialog_header"
        })}
      >
        <DialogContentText>
          <FormattedMessage
            defaultMessage="{counter,plural,one{Are you sure you want to delete this variant?} other{Are you sure you want to delete {displayQuantity} variants?}}"
            id="dialog_content"
            description="dialog content"
            values={{
              counter: maybe(() => params.ids.length),
              displayQuantity: <strong>{maybe(() => params.ids.length)}</strong>
            }}
          />
        </DialogContentText>
      </ActionDialog>
    </>
  );
};
export default ProductUpdate;
