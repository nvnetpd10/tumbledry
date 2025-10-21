import Button from "@material-ui/core/Button";
import DialogContentText from "@material-ui/core/DialogContentText";
import ActionDialog from "@saleor/components/ActionDialog";
import AssignProductVariantDialog from "@saleor/components/AssignProductVariantDialog";
import NotFoundPage from "@saleor/components/NotFoundPage";
import { WindowTitle } from "@saleor/components/WindowTitle";
import { DEFAULT_INITIAL_SEARCH_DATA } from "@saleor/config";
import useBulkActions from "@saleor/hooks/useBulkActions";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import usePaginator, {
  createPaginationState
} from "@saleor/hooks/usePaginator";
import { commonMessages } from "@saleor/intl";
// import useProductSearch from "@saleor/searches/useProductSearch";
import useProductVariantSearch from "@saleor/searches/useProductVariantSearch";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";

import { getMutationState, maybe } from "../../misc";
import { ComboCreateInput } from "../../types/globalTypes";
import ComboDetailsPage, {
  ComboDetailsPageFormData
} from "../components/ComboDetailsPage/ComboDetailsPage";
import {
  useComboAddProductVariantsMutation,
  useComboDeleteMutation,
  useComboRemoveProductVariantsMutation,
  useComboUpdateMutation
} from "../mutations";
import { TypedComboDetailsQuery } from "../queries";
import { ComboAddProductVariants } from "../types/ComboAddProductVariants";
import { ComboDelete } from "../types/ComboDelete";
import { ComboDetailsQuery_combos_edges_node } from "../types/ComboDetailsQuery";
import { ComboRemoveProductVariants } from "../types/ComboRemoveProductVariants";
import { ComboUpdate } from "../types/ComboUpdate";
import {
  comboListUrl,
  comboUrl,
  ComboUrlDialog,
  ComboUrlQueryParams
} from "../urls";

interface ComboDetailsProps {
  id: string;
  params: ComboUrlQueryParams;
}

export const ComboDetails: React.FC<ComboDetailsProps> = ({ id, params }) => {
  // console.log(id);
  const navigate = useNavigator();
  const notify = useNotifier();
  const { isSelected, listElements, reset, toggle, toggleAll } = useBulkActions(
    params.ids
  );
  const paginate = usePaginator();
  const intl = useIntl();
  const { search, loadMore, result } = useProductVariantSearch({
    variables: DEFAULT_INITIAL_SEARCH_DATA
  });
  // const [updateMetadata] = useMetadataUpdate({});
  // const [updatePrivateMetadata] = usePrivateMetadataUpdate({});

  // const [mainProduct, setMainProduct] = useState([]);

  const handleComboUpdate = (data: ComboUpdate) => {
    if (data.comboUpdate) {
      notify({
        status: "success",
        text: intl.formatMessage(commonMessages.savedChanges)
      });
      navigate(comboUrl(id));
    } else {
      //   const backgroundImageError = data.comboUpdate.errors.find(
      //     error => error.field === ("backgroundImage" as keyof ComboInput)
      //   );
      //   if (backgroundImageError) {
      //     notify({
      //       status: "error",
      //       text: intl.formatMessage(commonMessages.somethingWentWrong)
      //     });
      //   }
      // console.log(data);
    }
  };
  const [updateCombo, updateComboOpts] = useComboUpdateMutation({
    onCompleted: handleComboUpdate
  });

  const [assignVariant, assignVariantOpts] = useComboAddProductVariantsMutation(
    {
      onCompleted: (data: ComboAddProductVariants) => {
        if (data.comboAddProductVariants) {
          notify({
            status: "success",
            text: intl.formatMessage({
              defaultMessage: "Added product to combo"
            })
          });
          navigate(comboUrl(id), true);
        }
      }
    }
  );

  const [
    unassignProduct,
    unassignProductOpts
  ] = useComboRemoveProductVariantsMutation({
    onCompleted: (data: ComboRemoveProductVariants) => {
      if (data.comboRemoveProductVariants) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Deleted product from combo"
          })
        });
        navigate(comboUrl(id), true);

        reset();
        closeModal();
      }
    }
  });

  const [removeCombo, removeComboOpts] = useComboDeleteMutation({
    onCompleted: (data: ComboDelete) => {
      if (data.comboDelete) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Deleted combo"
          })
        });
        navigate(comboListUrl());
      }
    }
  });

  const [openModal, closeModal] = createDialogActionHandlers<
    ComboUrlDialog,
    ComboUrlQueryParams
  >(navigate, params => comboUrl(id, params), params);

  const paginationState = createPaginationState(30, params);
  const handleBack = () => navigate(comboListUrl());

  return (
    <TypedComboDetailsQuery
      displayLoader
      variables={{ id, ...paginationState }}
    >
      {({ data, loading, refetch }) => {
        // console.log(data, loading);
        // if (loading || !data) {
        //   return <Skeleton />;
        // }

        const dummyCombo: ComboDetailsQuery_combos_edges_node = {
          __typename: "ComboType",
          createdAt: "",
          id: "1",
          isPublished: false,
          publicationDate: "",
          variant: {
            __typename: "ProductVariant",
            id: "1",
            name: "loading",
            product: {
              __typename: "Product",
              id: "1",
              isPublished: false,
              name: "loading...",
              productType: {
                __typename: "ProductType",
                id: "1",
                name: "loading..."
              },
              thumbnail: {
                __typename: "Image",
                alt: "",
                url: ""
              }
            },
            sku: ""
          },
          variants: {
            __typename: "ProductVariantCountableConnection",
            edges: [],
            pageInfo: {
              __typename: "PageInfo",
              endCursor: null,
              hasNextPage: false,
              hasPreviousPage: false,
              startCursor: null
            },
            totalCount: 0
          }
        };

        const comboEdge = maybe(() => data.combos.edges, []);
        const combo: ComboDetailsQuery_combos_edges_node = comboEdge.length
          ? comboEdge[0].node
          : dummyCombo;

        if (combo === null) {
          return <NotFoundPage onBack={handleBack} />;
        }

        const handleUpdate = async (formData: ComboDetailsPageFormData) => {
          const input: ComboCreateInput = {
            isPublished: formData.isPublished,
            publicationDate: formData.publicationDate,
            variantId: formData.variantId
          };

          await updateCombo({
            variables: {
              id,
              input
            }
          });
          // console.log(result);
          return [];
        };
        // const handleSubmit = createMetadataUpdateHandler(
        //   data?.combo,
        //   handleUpdate,
        //   variables => updateMetadata({ variables }),
        //   variables => updatePrivateMetadata({ variables })
        // );

        const handleSubmit = handleUpdate;

        const formTransitionState = getMutationState(
          updateComboOpts.called,
          updateComboOpts.loading
        );

        const { loadNextPage, loadPreviousPage, pageInfo } = paginate(
          combo.variants.pageInfo,
          paginationState,
          params
        );

        return (
          <>
            <WindowTitle
              title={maybe(() =>
                combo.variant.name
                  ? combo.variant.name
                  : combo.variant.product.name
              )}
            />
            <ComboDetailsPage
              onMainProductAdd={() => openModal("mainAssign")}
              onAdd={() => openModal("assign")}
              onBack={handleBack}
              disabled={loading}
              combo={combo}
              //   errors={updateComboOpts?.data?.comboUpdate.errors || []}
              errors={[]}
              isFeatured={false}
              onComboRemove={() => openModal("remove")}
              onSubmit={handleSubmit}
              onNextPage={loadNextPage}
              onPreviousPage={loadPreviousPage}
              pageInfo={pageInfo}
              onProductUnassign={(productId, event) => {
                event.stopPropagation();
                unassignProduct({
                  variables: {
                    id,
                    variants: [productId]
                  }
                }).then(() => {
                  refetch();
                });
              }}
              onRowClick={() => () => {}}
              saveButtonBarState={formTransitionState}
              toolbar={
                <Button
                  color="primary"
                  onClick={() =>
                    openModal("unassign", {
                      ids: listElements
                    })
                  }
                >
                  <FormattedMessage
                    defaultMessage="Unassign"
                    description="unassign product from combo, button"
                  />
                </Button>
              }
              isChecked={isSelected}
              selected={listElements.length}
              toggle={toggle}
              toggleAll={toggleAll}
            />
            <AssignProductVariantDialog
              confirmButtonState={assignVariantOpts.status}
              hasMore={result.data?.search?.pageInfo.hasNextPage}
              open={params.action === "assign"}
              onFetch={search}
              onFetchMore={loadMore}
              loading={result.loading}
              onClose={closeModal}
              onSubmit={variants =>
                assignVariant({
                  variables: {
                    id,
                    variants: variants.map(variant => variant.id)
                  }
                }).then(() => refetch())
              }
              productVariants={maybe(() =>
                result.data.search.edges
                  .map(edge => edge.node)
                  .filter(suggestedProduct => suggestedProduct.id)
              )}
              selectedItems={combo.variants.edges.map(edge => edge.node.sku)}
            />
            <AssignProductVariantDialog
              isMulti={false}
              confirmButtonState={assignVariantOpts.status}
              hasMore={result.data?.search?.pageInfo.hasNextPage}
              open={params.action === "mainAssign"}
              onFetch={search}
              onFetchMore={loadMore}
              loading={result.loading}
              onClose={closeModal}
              onSubmit={variant => {
                updateCombo({
                  variables: {
                    id,
                    input: { variantId: variant[0].id }
                  }
                });
              }}
              productVariants={maybe(() =>
                result.data.search.edges
                  .map(edge => edge.node)
                  .filter(suggestedProduct => suggestedProduct.id)
              )}
              selectedItems={[combo.variant.sku]}
            />
            <ActionDialog
              confirmButtonState={removeComboOpts.status}
              onClose={closeModal}
              onConfirm={() =>
                removeCombo({
                  variables: { id }
                })
              }
              open={params.action === "remove"}
              title={intl.formatMessage({
                defaultMessage: "Delete Combo",
                description: "dialog title"
              })}
              variant="delete"
            >
              <DialogContentText>
                <FormattedMessage
                  defaultMessage="Are you sure you want to delete {comboName}?"
                  values={{
                    comboName: (
                      <strong>
                        {maybe(
                          () =>
                            combo.variant.name
                              ? combo.variant.name
                              : combo.variant.product.name,
                          "..."
                        )}
                      </strong>
                    )
                  }}
                />
              </DialogContentText>
            </ActionDialog>
            <ActionDialog
              confirmButtonState={unassignProductOpts.status}
              onClose={closeModal}
              onConfirm={() =>
                unassignProduct({
                  variables: {
                    id,
                    variants: params.ids
                  }
                }).then(() => refetch())
              }
              open={params.action === "unassign"}
              title={intl.formatMessage({
                defaultMessage: "Unassign products from combo",
                description: "dialog title"
              })}
            >
              <DialogContentText>
                <FormattedMessage
                  defaultMessage="{counter,plural,one{Are you sure you want to unassign this product?} other{Are you sure you want to unassign {displayQuantity} products?}}"
                  values={{
                    counter: maybe(() => params.ids.length),
                    displayQuantity: (
                      <strong>{maybe(() => params.ids.length)}</strong>
                    )
                  }}
                />
              </DialogContentText>
            </ActionDialog>
          </>
        );
      }}
    </TypedComboDetailsQuery>
  );
};
export default ComboDetails;
