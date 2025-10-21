import React, { useState } from "react";
import { maybe } from "@saleor/misc";
import { FormattedMessage, useIntl } from "react-intl";
import { DialogContentText } from "@material-ui/core";
import { WindowTitle } from "@saleor/components/WindowTitle";
import { useReviewDetails } from "../../queries";
import ReviewUpdatePage from "../../components/ReviewUpdatePage";
import {
  productListUrl,
  productUrl,
  ProductUrlDialog,
  ProductUrlQueryParams
} from "../../urls";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import ActionDialog from "@saleor/components/ActionDialog";
import useNavigator from "@saleor/hooks/useNavigator";
import {
  useDeleteReviewMutation,
  useProductReviewImageCreate,
  useProductReviewImageDelete,
  useProductReviewImageUpdate
} from "../../mutations";
import useNotifier from "../../../hooks/useNotifier";
import ReviewCreate from "../ReviewCreate";

interface ReviewUpdateProps {
  params: any;
  id: string;
}

export const ReviewUpdate: React.FC<ReviewUpdateProps> = ({ params, id }) => {
  //   const { isSelected, listElements, reset, toggle, toggleAll } = useBulkActions(
  //     params.ids
  //   );
  const navigate = useNavigator();
  const intl = useIntl();
  const notify = useNotifier();

  const [openModal, closeModal] = createDialogActionHandlers<
    ProductUrlDialog,
    ProductUrlQueryParams
  >(navigate, params => productUrl(id, params), params);
  const [hasChanged, setHasChanged] = useState(false);
  const [showCreatePage, setShowCreatePage] = useState(false);

  const { data, loading, refetch } = useReviewDetails({
    displayLoader: true,
    variables: {
      id
    }
  });

  const handleBack = () => navigate(productListUrl());

  const [uploadDeleteReview, uploadDeleteReviewOpts] = useDeleteReviewMutation({
    onCompleted: (data: any) => {
      const errors = data?.productReviewDelete.errors;
      if (errors?.length) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Review Deleted Successfully",
            description: "Review Deleted",
            id: "deleted"
          })
        });
        handleBack();
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "Review Not Deleted",
            id: "review_delete_error"
          })
        });
      }
    }
  });
  const [productReviewImageUpdate] = useProductReviewImageUpdate({
    onCompleted: (data: any) => {
      const errors = data?.productReviewImageUpdate?.productErrors;
      if (errors?.length === 0) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Image updated Successfully",
            description: "Review Deleted",
            id: "deleted"
          })
        });
        refetch();
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "image not updated",
            id: "image_update_error"
          })
        });
      }
    }
  });

  const [productReviewImageCreate] = useProductReviewImageCreate({
    onCompleted: (data: any) => {
      const errors = data?.productReviewImageCreate?.productErrors;
      if (errors?.length === 0) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Image uploaded Successfully",
            description: "Review Uploaded",
            id: "upload"
          })
        });
        refetch();
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "image not uploaded",
            id: "image_upload_error"
          })
        });
      }
    }
  });

  const [productReviewImageDelete, productReviewImageDeleteOpts] = useProductReviewImageDelete({
    onCompleted: (data: any) => {
      const errors = data?.productReviewImageDelete?.productErrors;
      if (errors?.length === 0) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Image deleted Successfully",
            description: "Review Deleted",
            id: "deleted"
          })
        });
        refetch();
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "image not deleted",
            id: "image_update_error"
          })
        });
      }
    }
  });

  const editReviewImageHandler = image => {
    productReviewImageUpdate({
      variables: {
        id: data?.productReview?.images?.edges[0]?.node?.id,
        input: {
          alt: image.name,
          image,
          productReview: id
        }
      }
    });
  };

  const uploadReviewImageHandler = image => {
    productReviewImageCreate({
      variables: {
        input: {
          alt: image.name,
          image,
          productReview: id
        }
      }
    });
  };

  const reviewImageDeleteHandler = () => {
    productReviewImageDelete({
      variables: {
        id: data?.productReview?.images?.edges[0]?.node?.id,
      }
    });
    closeModal();
  };

  const triggerChange = () => {
    setHasChanged(true);
  };

  return (
    <>
      <WindowTitle title={maybe(() => data?.productReview?.title)} />
      {showCreatePage ? (
        <ReviewCreate
          productName={maybe(() => data?.productReview?.product?.name)}
          productId={maybe(() => data?.productReview?.product?.id)}
          onNavigate={() => setShowCreatePage(false)}

        />
      ) : (
        <>
          <ReviewUpdatePage
            id={id}
            reviews={data?.productReview}
            refetch={refetch}
            onBack={handleBack}
            disabled={loading}
            onDelete={() => openModal("remove")}
            editReviewImage={editReviewImageHandler}
            uploadReviewImage={uploadReviewImageHandler}
            hasChanged={hasChanged}
            setHasChanged={setHasChanged}
            triggerChange={triggerChange}
            onReviewImageDelete={() => openModal("delete-review-image")}
            showCreatePage={showCreatePage}
            onAdd={() => setShowCreatePage(true)}
          />
          <ActionDialog
            open={params.action === "remove"}
            onClose={closeModal}
            confirmButtonState={uploadDeleteReviewOpts.status}
            onConfirm={() => uploadDeleteReview({ variables: { id } })}
            variant="delete"
            title={intl.formatMessage({
              defaultMessage: "Delete Review",
              description: "dialog header",
              id: "dialog_header"
            })}
          >
            <DialogContentText>
              <FormattedMessage
                defaultMessage="Are you sure you want to delete this review?"
                description="delete product"
                id="delete_product"
              />
            </DialogContentText>
          </ActionDialog>
          <ActionDialog
            confirmButtonState={productReviewImageDeleteOpts.status}
            onClose={closeModal}
            onConfirm={reviewImageDeleteHandler}
            open={params.action === "delete-review-image"}
            title={intl.formatMessage({
              defaultMessage: "Delete image",
              description: "dialog title",
              id: "remove_review_image"
            })}
            variant="delete"
          >
            <DialogContentText>
              <FormattedMessage
                defaultMessage="Are you sure you want to delete review image?"
                id="remove_review_image"
              />
            </DialogContentText>
          </ActionDialog>
        </>
      )}
    </>
  );
};

ReviewUpdate.displayName = "ReviewUpdate";
export default ReviewUpdate;
