import placeholderImg from "@assets/images/placeholder255x255.png";
import AssignProductVariantDialog from "@saleor/components/AssignProductVariantDialog";
import NotFoundPage from "@saleor/components/NotFoundPage";
import { WindowTitle } from "@saleor/components/WindowTitle";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import useOnSetDefaultVariant from "@saleor/hooks/useOnSetDefaultVariant";
import useShop from "@saleor/hooks/useShop";
import { commonMessages } from "@saleor/intl";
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
import ActionDialog from "@saleor/components/ActionDialog";
import { DEFAULT_INITIAL_SEARCH_DATA } from "../../config";
import { useCreateFileHostingMutation } from "../../content/FileUpload/mutations";
import { decimal, getMetaDataValue, maybe, parseJson, weight } from "../../misc";
import useProductVariantUpsellSearch from "../../searches/useProductVariantUpsellSearch";
import ProductVariantDeleteDialog from "../components/ProductVariantDeleteDialog";
import ProductVariantPage, {
  ProductVariantPageSubmitData
} from "../components/ProductVariantPage";
import {
  useProductVariantReorderMutation,
  useVariantDeleteMutation,
  useVariantImageAssignMutation,
  useVariantImageUnassignMutation,
  useVariantUpdateMutation
} from "../mutations";
import { useProductVariantQuery } from "../queries";
import { VariantUpdate_productVariantUpdate_errors } from "../types/VariantUpdate";
import {
  productUrl,
  productVariantAddUrl,
  productVariantEditUrl,
  ProductVariantEditUrlDialog,
  ProductVariantEditUrlQueryParams
} from "../urls";
import { mapFormsetStockToStockInput } from "../utils/data";
import { createVariantReorderHandler } from "./ProductUpdate/handlers";
import DialogContentText from "@material-ui/core/DialogContentText";

interface ProductUpdateProps {
  variantId: string;
  productId: string;
  params: ProductVariantEditUrlQueryParams;
}

export const ProductVariant: React.FC<ProductUpdateProps> = ({
  variantId,
  productId,
  params
}) => {
  const shop = useShop();
  const navigate = useNavigator();
  const notify = useNotifier();
  const intl = useIntl();
  const [errors, setErrors] = useState<
    VariantUpdate_productVariantUpdate_errors[]
  >([]);
  const [selectedUpSellProd, setSelectedUpSellProd] = useState(null);
  const [popUp, setPopUp] = useState<string>("");
  useEffect(() => {
    setErrors([]);
  }, [variantId]);

  const warehouses = useWarehouseList({
    displayLoader: true,
    variables: {
      first: 50
    }
  });

  const { data, loading, refetch } = useProductVariantQuery({
    displayLoader: true,
    variables: {
      id: variantId
    }
  });
  const { search, loadMore, result } = useProductVariantUpsellSearch({
    variables: DEFAULT_INITIAL_SEARCH_DATA
  });
  const [updateMetadata] = useMetadataUpdate({});
  const [updatePrivateMetadata, updatePrivateMetadataOpts] = usePrivateMetadataUpdate({});

  const [openModal, closeModal] = createDialogActionHandlers<
    ProductVariantEditUrlDialog,
    ProductVariantEditUrlQueryParams
  >(
    navigate,
    params => productVariantEditUrl(productId, variantId, params),
    params
  );

  const handleBack = () => navigate(productUrl(productId));

  const [assignImage, assignImageOpts] = useVariantImageAssignMutation({});
  const [unassignImage, unassignImageOpts] = useVariantImageUnassignMutation(
    {}
  );
  const [deleteVariant, deleteVariantOpts] = useVariantDeleteMutation({
    onCompleted: (data: any) => {
      const errors = data?.productVariantDelete?.errors;
      if (errors?.length) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Variant removed",
            id: "variant_remove_success"
          })
        });
        navigate(productUrl(productId));
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "Variant remove failed",
            id: "Variant_remove_failed"
          })
        });
      }
    }
  });
  const [updateVariant, updateVariantOpts] = useVariantUpdateMutation({
    onCompleted: data => {
      const errors = data?.productVariantUpdate?.errors;
      if (errors?.length === 0) {
        notify({
          status: "success",
          text: intl.formatMessage(commonMessages.savedChanges)
        });
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "product variant update failed",
            id: "product_variant_update_failed"
          })
        });
      }
      setErrors(data.productVariantUpdate.errors);
    }
  });

  const [uploadFeedImage] = useCreateFileHostingMutation({
    onCompleted: data => {
      const errors = data?.createHostingFile.errors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "snackbar text",
            id: "error"
          })
        });
      }
    }
  });

  const variant = data?.productVariant;

  if (variant === null) {
    return <NotFoundPage onBack={handleBack} />;
  }

  const [
    reorderProductVariants,
    reorderProductVariantsOpts
  ] = useProductVariantReorderMutation({});

  const onSetDefaultVariant = useOnSetDefaultVariant(productId, variant);

  const handleVariantReorder = createVariantReorderHandler(
    variant?.product,
    variables => reorderProductVariants({ variables })
  );

  const disableFormSave =
    loading ||
    deleteVariantOpts.loading ||
    updateVariantOpts.loading ||
    assignImageOpts.loading ||
    unassignImageOpts.loading ||
    reorderProductVariantsOpts.loading;

  const handleImageSelect = (id: string) => () => {
    if (variant) {
      if (variant?.images?.map(image => image.id).indexOf(id) !== -1) {
        unassignImage({
          variables: {
            imageId: id,
            variantId: variant.id
          }
        });
      } else {
        assignImage({
          variables: {
            imageId: id,
            variantId: variant.id
          }
        });
      }
    }
  };

  const handleUpdate = async (data: ProductVariantPageSubmitData) => {
    const result = await updateVariant({
      variables: {
        addStocks: data.addStocks.map(mapFormsetStockToStockInput),
        attributes: data.attributes.map(attribute => ({
          id: attribute.id,
          values: [attribute.value]
        })),
        costPrice: decimal(data.costPrice),
        id: variantId,
        price: decimal(data.price),
        removeStocks: data.removeStocks,
        sku: data.sku,
        stocks: data.updateStocks.map(mapFormsetStockToStockInput),
        trackInventory: data.trackInventory,
        weight: weight(data.weight)
      }
    });

    return [
      ...result.data?.productVariantStocksCreate.errors,
      ...result.data?.productVariantStocksDelete.errors,
      ...result.data?.productVariantStocksUpdate.errors,
      ...result.data?.productVariantUpdate.errors
    ];
  };
  const handleSubmit = createMetadataUpdateHandler(
    data?.productVariant,
    handleUpdate,
    variables => updateMetadata({ variables }),
    variables => updatePrivateMetadata({ variables })
  );
  const handleRefetch = () => {
    refetch();
  };
  useEffect(() => {
    if (variant?.id && selectedUpSellProd) {
      updateMetadata({
        variables: {
          id: variant?.id,
          input: [
            { key: "upsell_product", value: JSON.stringify(selectedUpSellProd) }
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
  }, [selectedUpSellProd]);
  const unAssignUpsellProduct = () => {
    setSelectedUpSellProd([]);
    setPopUp("remove");
  };

  const privateMeta = variant?.privateMetadata;

  const googleFeedImageUrl =
    privateMeta ? parseJson(getMetaDataValue(privateMeta, "google_feed_image")) : "";

  const facebookFeedImageUrl =
    privateMeta ? parseJson(getMetaDataValue(privateMeta, "facebook_feed_image")) : "";

  const feedImageUploadHandler = async (file, feedType) => {
    const result = await uploadFeedImage({
      variables: {
        input: {
          image: file,
          name: file?.name
        }
      }
    });
    const data = result?.data?.createHostingFile;
    const imageUrl = data?.hosting?.imageUrl
    if (data?.errors?.length === 0 && imageUrl) {
      const metaResponse = await updatePrivateMetadata({
        variables: {
          id: variant?.id,
          input: [
            {
              key: feedType,
              value: JSON.stringify(imageUrl)
            }
          ],
          keysToDelete: []
        }
      });
      const errors = metaResponse?.data?.updatePrivateMetadata?.errors
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: `Unable to update feed : ${errors[0].message}`,
            description: "snackbar text",
            id: "error"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Feed added successfully",
            description: "snackbar text",
            id: "success"
          })
        });
      }
      refetch();
    }
  };

  const feedImageDeleteHandler = async (feedType) => {
    const res = await updatePrivateMetadata({
      variables: {
        id: variant?.id,
        input: [],
        keysToDelete: [feedType]
      }
    });
    if (res?.data?.deletePrivateMetadata?.errors?.length) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Unable to delete feed",
          description: "snackbar text",
          id: "error"
        })
      });
    } else {
      notify({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Feed deleted successfully",
          description: "snackbar text",
          id: "success"
        })
      });
    }
    closeModal();
  }

  const upSellProdResult =
    variant?.metadata && getMetaDataValue(variant?.metadata, "upsell_product");
  const upsellProd = upSellProdResult && JSON.parse(upSellProdResult);

  return (
    <>
      <WindowTitle title={data?.productVariant?.name} />
      <ProductVariantPage
        defaultWeightUnit={shop?.defaultWeightUnit}
        defaultVariantId={data?.productVariant.product.defaultVariant?.id}
        errors={errors}
        refetchVariant={handleRefetch}
        onSetDefaultVariant={onSetDefaultVariant}
        saveButtonBarState={updateVariantOpts.status}
        loading={disableFormSave}
        placeholderImage={placeholderImg}
        variant={variant}
        header={variant?.name || variant?.sku}
        warehouses={
          warehouses.data?.warehouses.edges.map(edge => edge.node) || []
        }
        onAdd={() => navigate(productVariantAddUrl(productId))}
        onBack={handleBack}
        onDelete={() => openModal("remove")}
        onAssignProd={() => openModal("assign")}
        unAssignProd={unAssignUpsellProduct}
        upSellProd={upsellProd}
        onImageSelect={handleImageSelect}
        onSubmit={handleSubmit}
        onWarehouseConfigure={() => navigate(warehouseAddPath)}
        onVariantClick={variantId => {
          navigate(productVariantEditUrl(productId, variantId));
        }}
        googleFeedImage={
          googleFeedImageUrl
            ? {
              url: googleFeedImageUrl,
              alt: ""
            }
            : null
        }
        facebookFeedImage={
          facebookFeedImageUrl
            ? {
              url: facebookFeedImageUrl,
              alt: ""
            }
            : null
        }
        onGoogleFeedImageUpload={(file) => feedImageUploadHandler(file, "google_feed_image")}
        onFacebookFeedImageUpload={(file) => feedImageUploadHandler(file, "facebook_feed_image")}
        onGoogleFeedImageDelete={() => openModal("delete-google-feed-image")}
        onFacebookFeedImageDelete={() => openModal("delete-facebook-feed-image")}
        onVariantReorder={handleVariantReorder}
      />
      <AssignProductVariantDialog
        isMulti={false}
        confirmButtonState={undefined}
        hasMore={result.data?.search?.pageInfo.hasNextPage}
        open={params.action === "assign"}
        onFetch={search}
        productVariants={maybe(() =>
          result.data.search.edges
            .map(edge => edge.node)
            .filter(suggestedProduct => suggestedProduct.id)
        )}
        loading={result.loading}
        onClose={closeModal}
        onFetchMore={loadMore}
        onSubmit={variant => {
          setSelectedUpSellProd([...variant]);
          closeModal();
          setPopUp("add");
          //   updateCombo({
          //     variables: {
          //       id,
          //       input: { variantId: variant[0].id }
          //     }
          //   });
          // }
        }}
      // selectedItems={[]}
      />
      <ProductVariantDeleteDialog
        confirmButtonState={deleteVariantOpts.status}
        onClose={() => navigate(productVariantEditUrl(productId, variantId))}
        onConfirm={() =>
          deleteVariant({
            variables: {
              id: variantId
            }
          })
        }
        open={params.action === "remove"}
        name={data?.productVariant?.name}
      />
      <ActionDialog
        confirmButtonState={updatePrivateMetadataOpts.status}
        onClose={closeModal}
        onConfirm={() => feedImageDeleteHandler("google_feed_image")}
        open={params.action === "delete-google-feed-image"}
        title={intl.formatMessage({
          defaultMessage: "Delete feed image",
          description: "dialog title",
          id: "remove_google_feed_image"
        })}
        variant="delete"
      >
        <DialogContentText>
          <FormattedMessage
            defaultMessage="Are you sure you want to delete google feed image?"
            id="remove_google_feed_image"
          />
        </DialogContentText>
      </ActionDialog>

      <ActionDialog
        confirmButtonState={updatePrivateMetadataOpts.status}
        onClose={closeModal}
        onConfirm={() => feedImageDeleteHandler("facebook_feed_image")}
        open={params.action === "delete-facebook-feed-image"}
        title={intl.formatMessage({
          defaultMessage: "Delete feed image",
          description: "dialog title",
          id: "remove_facebook_feed_image"
        })}
        variant="delete"
      >
        <DialogContentText>
          <FormattedMessage
            defaultMessage="Are you sure you want to delete facebook feed image?"
            id="remove_facebook_feed_image"
          />
        </DialogContentText>
      </ActionDialog>
    </>
  );
};
export default ProductVariant;
