import { WindowTitle } from "@saleor/components/WindowTitle";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import useProductSearch from "@saleor/searches/useProductSearch";
import React from "react";
import { useIntl } from "react-intl";
import ReviewCreatePage, {
  ReviewCreatePageFormData
} from "../components/ReviewCreatePage/ReviewCreatePage";
import { ProductUrlDialog, ProductUrlQueryParams, productAddUrl, productListUrl, productUrl } from "../urls";
import { useReviewCreateMutation } from "../mutations";
import { DEFAULT_INITIAL_SEARCH_DATA } from "@saleor/config";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import { maybe } from "@saleor/misc";
import AssignProductDialog from "@saleor/components/AssignProductDialog";

interface ReviewCreateProps {
  productName?: string;
  productId?: string;
  onNavigate?: () => void;
  params: ProductUrlQueryParams;
  // navigateOnCreate: boolean;
}

export const ReviewCreate: React.FC<ReviewCreateProps> = props => {
  const { productName, productId, onNavigate, params } = props;
  const navigate = useNavigator();
  const notify = useNotifier();
  const intl = useIntl();
  // const [updateMetadata] = useMetadataUpdate({});
  // const [updatePrivateMetadata] = usePrivateMetadataUpdate({});
  const [mainProduct, setMainProduct] = React.useState<any>([]);

  const {
    loadMore: loadMoreProducts,
    search: searchProducts,
    result
  } = useProductSearch({
    variables: DEFAULT_INITIAL_SEARCH_DATA
  });

  const [openModal, closeModal] = createDialogActionHandlers<
    ProductUrlDialog,
    ProductUrlQueryParams
  >(navigate, params => productAddUrl(params), params);

  const [
    reviewCreate,
    reviewCreateOpts
  ] = useReviewCreateMutation({
    onCompleted: data => {
      const errors = data?.productReviewCreate?.errors;
      if (errors?.length === 0) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Review Added",
            id: "Review_Creation_success"
          })
        });
        if (!!onNavigate) {
          onNavigate();
        }
        navigate(productUrl(data.productReviewCreate.productReview.id));
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0]?.message,
            description: "Review Creation failed",
            id: "Review_Creation_failed"
          })
        });
      }
    }
  });

  const handleCreate = async (formData: ReviewCreatePageFormData) => {
    const id = productId ? productId : mainProduct[0]?.id
    if (!id) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Please add product",
          description: "Review Creation failed",
          id: "Review_Creation_failed"
        })
      });
    } else if (formData.rating === "") {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Rating is required!",
          description: "Review Creation failed",
          id: "Review_Creation_failed"
        })
      });
    } else {
      const result = await reviewCreate({
        variables: {
          input: {
            productId: id,
            title: formData.title,
            review: formData.review,
            userName: formData.userName,
            isPublished: formData.isPublished,
            verified: formData.verified,
            publishedDate: formData.publishedOn,
            rating: Number(formData.rating),
            helpfulRatings: Number(formData.helpfulRatings),
            userEmail: formData.userEmail,
            phone: formData.phone
          }
        }
      });
      return result?.data?.productReviewCreate?.productReview?.id || null;
    }
  };

  // const handleSubmit = createMetadataCreateHandler(
  //   handleCreate
  // );

  return (
    <>
      <WindowTitle
        title={intl.formatMessage({
          defaultMessage: "Add Review",
          description: "window title",
          id: "window_title"
        })}
      />
      <ReviewCreatePage
        errors={reviewCreateOpts.data?.productReviewCreate.errors || []}
        onBack={() => navigate(productListUrl())}
        productName={productName ? productName : (mainProduct ? mainProduct[0]?.name : "")}
        disabled={reviewCreateOpts.loading}
        onSubmit={handleCreate}
        saveButtonBarState={reviewCreateOpts.status}
        onProductAdd={() => openModal("add-product")}
        showAddProduct={productId ? false : true}
      />
      <AssignProductDialog
        confirmButtonState="default"
        isMulti={false}
        hasMore={result?.data?.search?.pageInfo.hasNextPage}
        open={params?.action === "add-product"}
        onFetch={searchProducts}
        onFetchMore={loadMoreProducts}
        loading={result.loading}
        onClose={closeModal}
        onSubmit={products => {
          setMainProduct(products);
          closeModal();
        }}
        products={maybe(() =>
          result.data.search.edges
            .map(edge => edge.node)
            .filter(suggestedProduct => suggestedProduct.id)
        )}
        selectedItems={mainProduct}
      />
    </>
  );
};
export default ReviewCreate;
