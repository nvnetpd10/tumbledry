import AssignProductVariantDialog from "@saleor/components/AssignProductVariantDialog";
import { WindowTitle } from "@saleor/components/WindowTitle";
import { DEFAULT_INITIAL_SEARCH_DATA } from "@saleor/config";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import { commonMessages } from "@saleor/intl";
import { maybe } from "@saleor/misc";
import useProductVariantSearch from "@saleor/searches/useProductVariantSearch";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import React, { useState } from "react";
import { useIntl } from "react-intl";

import ComboCreatePage from "../components/ComboCreatePage/ComboCreatePage";
import { useComboCreateMutation } from "../mutations";
import {
  comboAddUrl,
  comboListUrl,
  comboUrl,
  ComboUrlDialog,
  ComboUrlQueryParams
} from "../urls";

export const ComboCreate: React.FC<{ params: ComboUrlQueryParams }> = ({
  params
}) => {
  const navigate = useNavigator();
  const notify = useNotifier();
  const intl = useIntl();
  // const [updateMetadata] = useMetadataUpdate({});
  // const [updatePrivateMetadata] = usePrivateMetadataUpdate({});

  const [mainProduct, setMainProduct] = useState([]);
  const [childrenProducts] = useState([]);

  const { search, loadMore, result } = useProductVariantSearch({
    variables: DEFAULT_INITIAL_SEARCH_DATA
  });

  const [openModal, closeModal] = createDialogActionHandlers<
    ComboUrlDialog,
    ComboUrlQueryParams
  >(navigate, params => comboAddUrl(params), params);

  const [createCombo, createComboOpts] = useComboCreateMutation({
    onCompleted: data => {
      //   if (data.comboCreate.errors.length === 0) {
      //     notify({
      //       status: "success",
      //       text: intl.formatMessage(commonMessages.savedChanges)
      //     });
      //     navigate(comboUrl(data.collectionCreate.collection.id));
      //   } else {
      //     const backgroundImageError = data.collectionCreate.errors.find(
      //       error =>
      //         error.field === ("backgroundImage" as keyof CollectionCreateInput)
      //     );
      //     if (backgroundImageError) {
      //       notify({
      //         status: "error",
      //         text: intl.formatMessage(commonMessages.somethingWentWrong)
      //       });
      //     }
      //   }
      notify({
        status: "success",
        text: intl.formatMessage(commonMessages.savedChanges)
      });
      navigate(comboUrl(data.comboCreate.combo.id));
    }
  });

  const handleCreate = async () => {
    const result = await createCombo({
      variables: {
        input: {
          variantId: mainProduct[0].id
          // products: childrenProducts.map(product => product.id)
        }
      }
    });

    return result.data?.comboCreate.combo?.id || null;
  };

  //   const handleSubmit = createMetadataCreateHandler(
  //     handleCreate,
  //     updateMetadata,
  //     updatePrivateMetadata
  //   );

  const handleSubmit = handleCreate;

  return (
    <>
      <WindowTitle
        title={intl.formatMessage({
          defaultMessage: "Create Combo",
          description: "window title"
        })}
      />
      <ComboCreatePage
        // errors={createComboOpts.data?.collectionCreate.errors || []}
        errors={[]}
        onBack={() => navigate(comboListUrl())}
        disabled={createComboOpts.loading}
        onSubmit={handleSubmit}
        saveButtonBarState={createComboOpts.status}
        onMainProductAdd={() => openModal("mainAssign")}
        mainProduct={mainProduct}
        onProductsAdd={() => openModal("assign")}
        childrenProducts={childrenProducts}
      />

      <AssignProductVariantDialog
        isMulti={false}
        confirmButtonState="default"
        hasMore={result.data?.search?.pageInfo.hasNextPage}
        open={params.action === "mainAssign"}
        onFetch={search}
        onFetchMore={loadMore}
        loading={result.loading}
        onClose={closeModal}
        onSubmit={products => {
          setMainProduct(products);
          closeModal();
        }}
        productVariants={maybe(() =>
          result.data.search.edges
            .map(edge => edge.node)
            .filter(suggestedProduct => suggestedProduct.id)
        )}
        selectedItems={mainProduct}
      />
    </>
  );
};
export default ComboCreate;
