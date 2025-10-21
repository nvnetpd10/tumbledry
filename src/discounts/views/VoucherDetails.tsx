import { useMutation } from "@apollo/react-hooks";
import Button from "@material-ui/core/Button";
import DialogContentText from "@material-ui/core/DialogContentText";
import ActionDialog from "@saleor/components/ActionDialog";
import AssignCategoriesDialog from "@saleor/components/AssignCategoryDialog";
import AssignCollectionDialog from "@saleor/components/AssignCollectionDialog";
import { WindowTitle } from "@saleor/components/WindowTitle";
import { DEFAULT_INITIAL_SEARCH_DATA, PAGINATE_BY } from "@saleor/config";
import useBulkActions from "@saleor/hooks/useBulkActions";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import { createPaginationState } from "@saleor/hooks/usePaginator";
import useShop from "@saleor/hooks/useShop";
import { commonMessages, sectionNames } from "@saleor/intl";
import { SearchProducts_search_edges_node } from "@saleor/searches/types/SearchProducts";
import useCategorySearch from "@saleor/searches/useCategorySearch";
import useCollectionSearch from "@saleor/searches/useCollectionSearch";
import useVoucherProductSearch from "@saleor/searches/useVoucherProductSearch";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import gql from "graphql-tag";
import { toNumber } from "lodash";
import React, { useRef, useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";

import { categoryUrl } from "../../categories/urls";
import { collectionUrl } from "../../collections/urls";
import { maybe } from "../../misc";
import { productUrl } from "../../products/urls";
// import {
//   DiscountValueTypeEnum,
//   VoucherTypeEnum
// } from "../../types/globalTypes";
// import DiscountCountrySelectDialog from "../components/DiscountCountrySelectDialog";
import VoucherDetailsPage, {
  VoucherDetailsPageFormData,
  VoucherDetailsPageTab
} from "../components/VoucherDetailsPage";
import {
  TypedVoucherCataloguesAdd,
  TypedVoucherCataloguesRemove,
  TypedVoucherDelete,
  TypedVoucherUpdate
} from "../mutations";
import { TypedVoucherDetails } from "../queries";
// import { RequirementsPicker } from "../types";
import { VoucherCataloguesAdd } from "../types/VoucherCataloguesAdd";
import { VoucherCataloguesRemove } from "../types/VoucherCataloguesRemove";
import { VoucherRuleUpdate } from "../types/VoucherCreate";
import { VoucherDelete } from "../types/VoucherDelete";
import { VoucherRuleDetails_details_edges_node_details } from "../types/VoucherDetails";
// import { VoucherUpdate } from "../types/VoucherUpdate";
import {
  voucherListUrl,
  voucherUrl,
  VoucherUrlDialog,
  VoucherUrlQueryParams
} from "../urls";
import { validateActionFields } from "./helpers/validateActionJson";
import { validateConditionFields } from "./helpers/validateConditionJson";

export const getVoucherConditionSkus = (
  voucher: VoucherRuleDetails_details_edges_node_details
) => {
  let initSkus;
  const initCondition = maybe(() => JSON.parse(voucher.condition), {});
  try {
    initSkus = maybe(
      () => initCondition?.condition?.[0]?.condition.valid_on_skus,
      []
    );
  } catch (error) {
    return;
  }

  return initSkus;
};

interface VoucherDetailsProps {
  id: string;
  params: VoucherUrlQueryParams;
}

export const VoucherDetails: React.FC<VoucherDetailsProps> = ({
  id,
  params
}) => {
  const assignDialogRef = useRef<HTMLDivElement>(null);
  const unassignDialogRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigator();
  const notify = useNotifier();
  const shop = useShop();
  const {
    isSelected,
    listElements,
    reset,
    toggle,
    toggleAll
  } = useBulkActions();
  const intl = useIntl();

  const {
    loadMore: loadMoreProducts,
    search: searchProducts,
    result: searchProductsOpts
  } = useVoucherProductSearch({
    variables: DEFAULT_INITIAL_SEARCH_DATA
  });
  const paginationState = createPaginationState(PAGINATE_BY, params);
  const changeTab = (tab: VoucherDetailsPageTab) => {
    reset();
    navigate(
      voucherUrl(id, {
        activeTab: tab
      })
    );
  };

  const handleVoucherDelete = (data: VoucherDelete) => {
    if (data?.voucherRuleDelete?.errors.length === 0) {
      notify({
        status: "success",
        text: intl.formatMessage({
          defaultMessage: "Deleted voucher",
          id: "voucher delete"
        })
      });
      navigate(voucherListUrl(), true);
    }
  };

  const updateVoucher = gql`
    mutation VoucherRuleLinkUpdate($id: ID!, $input: VoucherRuleLinkInput!) {
      voucherRuleLinkUpdate(id: $id, input: $input) {
        voucherRuleLink {
          id
          isEnabled
          code
          rule {
            id
            name
            isDefault
          }
        }
        voucherErrors {
          code
          message
        }
      }
    }
  `;
  // for creating voucher link
  const createVoucherLink = gql`
    mutation VoucherRuleLinkCreate($input: VoucherRuleLinkInput!) {
      voucherRuleLinkCreate(input: $input) {
        voucherRuleLink {
          id
          code
          rule {
            id
            name
          }
        }
        voucherErrors {
          field
          message
          code
        }
      }
    }
  `;

  // @ts-ignore
  const [voucherUpdate, { data }] = useMutation(updateVoucher);
  const [voucherLinkCreate] = useMutation(createVoucherLink);
  const handleVoucherLinkCreate = (data: any) => {
    voucherLinkCreate({
      variables: {
        input: {
          code: data.code,
          rule: data.rule,
          isEnabled: data.isEnabled
        }
      }
    });
  };
  const handleVoucherUpdate = (data: VoucherRuleUpdate) => {
    if (code && code !== oCode) {
      if (data?.voucherRuleUpdate?.voucherErrors?.length === 0) {
        voucherUpdate({
          variables: {
            id:
              data?.voucherRuleUpdate?.voucherRule?.links?.edges?.[0]?.node?.id,
            input: {
              code,
              rule: data?.voucherRuleUpdate?.voucherRule?.id
            }
          }
        })
          // @ts-ignore
          .then(res => {
            // console.log(res)
            closeModal();
            notify({
              status: "success",
              text: intl.formatMessage(commonMessages.savedChanges)
            });
          })
          // @ts-ignore
          .catch(err => {
            // console.log(err)
            notifyError("Something went wrong. Try again!");
          });
      } else {
        notifyError("Something went wrong. Try again!");
      }
    } else {
      if (data?.voucherRuleUpdate?.voucherErrors?.length === 0) {
        closeModal();
        notify({
          status: "success",
          text: intl.formatMessage(commonMessages.savedChanges)
        });
      } else {
        notifyError("Something went wrong. Try again!");
      }
    }
  };

  const [openModal, closeModal] = createDialogActionHandlers<
    VoucherUrlDialog,
    VoucherUrlQueryParams
  >(navigate, params => voucherUrl(id, params), params);

  const handleCatalogueAdd = (data: VoucherCataloguesAdd) => {
    if (data.voucherCataloguesAdd.errors.length === 0) {
      closeModal();
    }
  };

  const handleCatalogueRemove = (data: VoucherCataloguesRemove) => {
    if (data.voucherCataloguesRemove.errors.length === 0) {
      closeModal();
      reset();
    }
  };

  const canOpenBulkActionDialog = maybe(() => params.ids.length > 0);

  const [code, setCode] = useState("");
  const [oCode, setOCode] = useState("");

  const notifyError = msg => {
    notify({
      status: "error",
      text: msg
    });
  };

  const isValidJson = text => {
    if (
      /^[\],:{}\s]*$/.test(
        text
          .replace(/\\["\\\/bfnrtu]/g, "@")
          .replace(
            /"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,
            "]"
          )
          .replace(/(?:^|:|,)(?:\s*\[)+/g, "")
      )
    ) {
      return true;
    } else {
      return false;
    }
  };

  const converDateAndTimeToIsoString = (date, time) => {
    const sd = date.split("-");
    const st = time.split(":");
    const d = new Date(+sd[0], +sd[1] - 1, +sd[2], +st[0], +st[1]);
    return d.toISOString();
  };

  return (
    <TypedVoucherCataloguesRemove onCompleted={handleCatalogueRemove}>
      {(voucherCataloguesRemove, voucherCataloguesRemoveOpts) => (
        <TypedVoucherCataloguesAdd onCompleted={handleCatalogueAdd}>
          {(voucherCataloguesAdd, voucherCataloguesAddOpts) => (
            <TypedVoucherUpdate onCompleted={handleVoucherUpdate}>
              {(voucherUpdate, voucherUpdateOpts) => (
                <TypedVoucherDelete onCompleted={handleVoucherDelete}>
                  {(voucherDelete, voucherDeleteOpts) => (
                    <TypedVoucherDetails
                      displayLoader
                      variables={{ id, ...paginationState }}
                    >
                      {({ data, loading, refetch }) => {
                        const voucher = maybe(
                          () => data?.voucherRule?.edges[0]?.node
                        );
                        const assignConfirmStatus =
                          voucherCataloguesAddOpts.status;
                        const unAssignConfirmStatus =
                          voucherCataloguesRemoveOpts.status;
                        // const tabPageInfo =
                        //   params.activeTab === VoucherDetailsPageTab.categories
                        //     ? maybe(() => data.voucher.categories.pageInfo)
                        //     : params.activeTab ===
                        //       VoucherDetailsPageTab.collections
                        //     ? maybe(() => data.voucher.collections.pageInfo)
                        //     : maybe(() => data.voucher.products.pageInfo);
                        setOCode(
                          data?.voucherRule?.edges?.[0]?.node?.links?.edges?.[0]
                            ?.node?.code
                        );
                        const handleCategoriesUnassign = (ids: string[]) =>
                          voucherCataloguesRemove({
                            variables: {
                              ...paginationState,
                              id,
                              input: {
                                categories: ids
                              }
                            }
                          });

                        // const handleCollectionsUnassign = (ids: string[]) =>
                        //   voucherCataloguesRemove({
                        //     variables: {
                        //       ...paginationState,
                        //       id,
                        //       input: {
                        //         collections: ids
                        //       }
                        //     }
                        //   });

                        const handleProductsUnassign = (ids: string[]) =>
                          voucherCataloguesRemove({
                            variables: {
                              ...paginationState,
                              id,
                              input: {
                                products: ids
                              }
                            }
                          });

                        const handleSubmit = async (
                          data: VoucherDetailsPageFormData
                        ) => {
                          const actionError =
                            validateActionFields(data) ||
                            validateConditionFields(data);
                          if (actionError) {
                            notifyError(actionError);
                            return;
                          }
                          if (
                            data.code?.length === 0 &&
                            !data.isDefaultCoupon
                          ) {
                            notifyError("Coupon code is required");
                            return;
                          }
                          if (data.ruleName?.length === 0) {
                            notifyError("Rule name is required");
                            return;
                          }
                          // console.log("rule")
                          if (
                            data.actionJson?.length === 0 ||
                            !isValidJson(data.actionJson)
                          ) {
                            notifyError("Action JSON is not valid");
                            return;
                          }
                          // console.log("action")
                          if (
                            data.conditionJson?.length === 0 ||
                            !isValidJson(data.conditionJson)
                          ) {
                            notifyError("Condition JSON is not valid");
                            return;
                          }
                          // console.log("condition")
                          if (
                            data.startDate?.length === 0 ||
                            data.startTime?.length === 0
                          ) {
                            notifyError("Select start date and time");
                            return;
                          }
                          // console.log("start date")
                          if (
                            data.hasEndDate &&
                            (data.startDate?.length === 0 ||
                              data.startTime?.length === 0)
                          ) {
                            notifyError("Select end date and time");
                            return;
                          }
                          // console.log("end date")
                          if (data.isDefaultCoupon) {
                            setCode(undefined);
                          } else {
                            setCode(data.code);
                          }
                          const result = await voucherUpdate({
                            variables: {
                              id,
                              input: {
                                name: data.ruleName,
                                slug: data.ruleName.replace(" ", "-"),
                                description: data.ruleDescription,
                                action: data.actionJson,
                                condition: data.conditionJson,
                                isDefault: data.isDefaultCoupon,
                                isEnabled: data.isEnabled,
                                usePerCustomer:
                                  data.usePerCustomer &&
                                  data.usePerCustomer.length === 0
                                    ? null
                                    : toNumber(data.usePerCustomer),
                                maxUsage:
                                  data.maxUsage && data.maxUsage.length === 0
                                    ? null
                                    : toNumber(data.maxUsage),
                                startDate: converDateAndTimeToIsoString(
                                  data.startDate,
                                  data.startTime
                                ),
                                endDate: data.hasEndDate
                                  ? converDateAndTimeToIsoString(
                                      data.endDate,
                                      data.endTime
                                    )
                                  : null
                                // applyOncePerCustomer: data.applyOncePerCustomer,
                                // applyOncePerOrder: data.applyOncePerOrder,
                                // discountValue:
                                //   data.discountType.toString() === "SHIPPING"
                                //     ? 100
                                //     : decimal(data.value),
                                // discountValueType:
                                //   data.discountType.toString() === "SHIPPING"
                                //     ? DiscountValueTypeEnum.PERCENTAGE
                                //     : data.discountType,
                                // endDate: data.hasEndDate
                                //   ? joinDateTime(data.endDate, data.endTime)
                                //   : null,
                                // minAmountSpent:
                                //   data.requirementsPicker !==
                                //   RequirementsPicker.ORDER
                                //     ? 0
                                //     : parseFloat(data.minSpent),
                                // minCheckoutItemsQuantity:
                                //   data.requirementsPicker !==
                                //   RequirementsPicker.ITEM
                                //     ? 0
                                //     : parseFloat(data.minCheckoutItemsQuantity),
                                // startDate: joinDateTime(
                                //   data.startDate,
                                //   data.startTime
                                // ),
                                // type:
                                //   data.discountType.toString() === "SHIPPING"
                                //     ? VoucherTypeEnum.SHIPPING
                                //     : data.type,
                                // usageLimit: data.hasUsageLimit
                                //   ? parseInt(data.usageLimit, 10)
                                //   : null
                              }
                            }
                          });

                          return result.data.voucherRuleUpdate.voucherErrors;
                        };

                        return (
                          <>
                            <WindowTitle
                              title={intl.formatMessage(sectionNames.vouchers)}
                            />
                            <VoucherDetailsPage
                              handleProductsUnassign={handleProductsUnassign}
                              params={params}
                              canOpenBulkActionDialog={canOpenBulkActionDialog}
                              unAssignConfirmStatus={unAssignConfirmStatus}
                              isUnassignProductsDialogOpen={
                                params.action === "unassign-product" &&
                                canOpenBulkActionDialog
                              }
                              assignDialogRef={assignDialogRef}
                              unassignDialogRef={unassignDialogRef}
                              assignConfirmStatus={assignConfirmStatus}
                              hasMoreProductSearch={
                                searchProductsOpts.data?.search.pageInfo
                                  .hasNextPage
                              }
                              searchProducts={searchProducts}
                              loadMoreProducts={loadMoreProducts}
                              isSearchLoading={searchProductsOpts.loading}
                              searchedProducts={maybe(() =>
                                searchProductsOpts.data.search.edges
                                  .map(edge => edge.node)
                                  .filter(
                                    suggestedProduct => suggestedProduct.id
                                  )
                              )}
                              assignSubmitToCatalogHandler={(
                                products: SearchProducts_search_edges_node[]
                              ) => {
                                voucherCataloguesAdd({
                                  variables: {
                                    ...paginationState,
                                    id,
                                    input: {
                                      products: products.map(
                                        product => product.id
                                      )
                                    }
                                  }
                                });
                              }}
                              closeModal={closeModal}
                              openModal={openModal}
                              isAssignProductOpen={
                                params.action === "assign-product"
                              }
                              // @ts-ignore
                              onCountryUnassign={() => {}}
                              // @ts-ignore
                              onNextPage={() => {}}
                              // @ts-ignore
                              onPreviousPage={() => {}}
                              defaultCurrency={maybe(
                                () => shop.defaultCurrency
                              )}
                              refetch={refetch}
                              voucher={voucher}
                              disabled={
                                loading || voucherCataloguesRemoveOpts.loading
                              }
                              errors={
                                voucherUpdateOpts.data?.voucherRuleUpdate
                                  ?.voucherErrors || []
                              }
                              // pageInfo={pageInfo}
                              // onNextPage={loadNextPage}
                              // onPreviousPage={loadPreviousPage}
                              onCategoryAssign={() =>
                                openModal("assign-category")
                              }
                              onCategoryClick={id => () =>
                                navigate(categoryUrl(id))}
                              // onCollectionAssign={() =>
                              //   openModal("assign-collection")
                              // }
                              // onCollectionUnassign={collectionId =>
                              //   voucherCataloguesRemove({
                              //     variables: {
                              //       ...paginationState,
                              //       id,
                              //       input: {
                              //         collections: [collectionId]
                              //       }
                              //     }
                              //   })
                              // }
                              onCountryAssign={() =>
                                openModal("assign-country")
                              }
                              // onCountryUnassign={countryCode =>
                              //   voucherUpdate({
                              //     variables: {
                              //       ...paginationState,
                              //       id,
                              //       input: {
                              //         countries: data.voucher.countries
                              //           .filter(
                              //             country =>
                              //               country.code !== countryCode
                              //           )
                              //           .map(country => country.code)
                              //       }
                              //     }
                              //   })
                              // }
                              onCategoryUnassign={categoryId =>
                                voucherCataloguesRemove({
                                  variables: {
                                    ...paginationState,
                                    id,
                                    input: {
                                      categories: [categoryId]
                                    }
                                  }
                                })
                              }
                              // onCollectionClick={id => () =>
                              //   navigate(collectionUrl(id))}
                              onProductAssign={() =>
                                openModal("assign-product")
                              }
                              onProductUnassign={productId =>
                                voucherCataloguesRemove({
                                  variables: {
                                    ...paginationState,
                                    id,
                                    input: {
                                      products: [productId]
                                    }
                                  }
                                })
                              }
                              onProductClick={id => () =>
                                navigate(productUrl(id))}
                              activeTab={params.activeTab}
                              onBack={() => navigate(voucherListUrl())}
                              onTabClick={changeTab}
                              onSubmit={handleSubmit}
                              onRemove={() => openModal("remove")}
                              saveButtonBarState={voucherUpdateOpts.status}
                              categoryListToolbar={
                                <Button
                                  color="primary"
                                  onClick={() =>
                                    openModal("unassign-category", {
                                      ids: listElements
                                    })
                                  }
                                >
                                  <FormattedMessage
                                    defaultMessage="Unassign"
                                    description="unassign category from voucher, button"
                                    id="voucherDetailsUnassignCategory"
                                  />
                                </Button>
                              }
                              // collectionListToolbar={
                              //   <Button
                              //     color="primary"
                              //     onClick={() =>
                              //       openModal("unassign-collection", {
                              //         ids: listElements
                              //       })
                              //     }
                              //   >
                              //     <FormattedMessage
                              //       defaultMessage="Unassign"
                              //       description="unassign collection from voucher, button"
                              //       id="voucherDetailsUnassignCollection"
                              //     />
                              //   </Button>
                              // }
                              productListToolbar={
                                <Button
                                  color="primary"
                                  onClick={() =>
                                    openModal("unassign-product", {
                                      ids: listElements
                                    })
                                  }
                                >
                                  <FormattedMessage
                                    defaultMessage="Unassign"
                                    description="unassign product from voucher, button"
                                    id="voucherDetailsUnassignProduct"
                                  />
                                </Button>
                              }
                              isChecked={isSelected}
                              selected={listElements.length}
                              listElements={listElements}
                              toggle={toggle}
                              toggleAll={toggleAll}
                              reset={reset}
                            />
                            {/* <AssignCategoriesDialog
                              categories={maybe(() =>
                                searchCategoriesOpts.data.search.edges
                                  .map(edge => edge.node)
                                  .filter(
                                    suggestedCategory => suggestedCategory.id
                                  )
                              )}
                              confirmButtonState={
                                voucherCataloguesAddOpts.status
                              }
                              hasMore={
                                searchCategoriesOpts.data?.search.pageInfo
                                  .hasNextPage
                              }
                              open={params.action === "assign-category"}
                              onFetch={searchCategories}
                              onFetchMore={loadMoreCategories}
                              loading={searchCategoriesOpts.loading}
                              onClose={closeModal}
                              onSubmit={categories =>
                                voucherCataloguesAdd({
                                  variables: {
                                    ...paginationState,
                                    id,
                                    input: {
                                      categories
                                    }
                                  }
                                })
                              }
                            /> */}
                            {/* <AssignCollectionDialog
                              collections={maybe(() =>
                                searchCollectionsOpts.data.search.edges
                                  .map(edge => edge.node)
                                  .filter(
                                    suggestedCategory => suggestedCategory.id
                                  )
                              )}
                              confirmButtonState={
                                voucherCataloguesAddOpts.status
                              }
                              hasMore={
                                searchCollectionsOpts.data?.search.pageInfo
                                  .hasNextPage
                              }
                              open={params.action === "assign-collection"}
                              onFetch={searchCollections}
                              onFetchMore={loadMoreCollections}
                              loading={searchCollectionsOpts.loading}
                              onClose={closeModal}
                              onSubmit={collections =>
                                voucherCataloguesAdd({
                                  variables: {
                                    ...paginationState,
                                    id,
                                    input: {
                                      collections
                                    }
                                  }
                                })
                              }
                            /> */}
                            {/* <DiscountCountrySelectDialog
                              confirmButtonState={voucherUpdateOpts.status}
                              countries={maybe(() => shop.countries, [])}
                              onClose={() => navigate(voucherUrl(id))}
                              onConfirm={formData =>
                                voucherUpdate({
                                  variables: {
                                    id,
                                    input: {
                                      countries: formData.countries
                                    }
                                  }
                                })
                              }
                              open={params.action === "assign-country"}
                              initial={maybe(
                                () =>
                                  data.voucher.countries.map(
                                    country => country.code
                                  ),
                                []
                              )}
                            /> */}
                            <div
                              ref={assignDialogRef}
                              id="voucher-details-assign-products"
                            />

                            {/* <ActionDialog
                              open={
                                params.action === "unassign-category" &&
                                canOpenBulkActionDialog
                              }
                              title={intl.formatMessage({
                                defaultMessage:
                                  "Unassign Categories From Voucher",
                                description: "dialog header"
                              })}
                              confirmButtonState={
                                voucherCataloguesRemoveOpts.status
                              }
                              onClose={closeModal}
                              onConfirm={() =>
                                handleCategoriesUnassign(params.ids)
                              }
                            >
                              {canOpenBulkActionDialog && (
                                <DialogContentText>
                                  <FormattedMessage
                                    defaultMessage="{counter,plural,one{Are you sure you want to unassign this category?} other{Are you sure you want to unassign {displayQuantity} categories?}}"
                                    description="dialog content"
                                    values={{
                                      counter: params.ids.length,
                                      displayQuantity: (
                                        <strong>{params.ids.length}</strong>
                                      )
                                    }}
                                  />
                                </DialogContentText>
                              )}
                            </ActionDialog> */}
                            {/* <ActionDialog
                              open={
                                params.action === "unassign-collection" &&
                                canOpenBulkActionDialog
                              }
                              title={intl.formatMessage({
                                defaultMessage:
                                  "Unassign Collections From Voucher",
                                description: "dialog header"
                              })}
                              confirmButtonState={
                                voucherCataloguesRemoveOpts.status
                              }
                              onClose={closeModal}
                              onConfirm={() =>
                                handleCollectionsUnassign(params.ids)
                              }
                            >
                              {canOpenBulkActionDialog && (
                                <DialogContentText>
                                  <FormattedMessage
                                    defaultMessage="{counter,plural,one{Are you sure you want to unassign this collection?} other{Are you sure you want to unassign {displayQuantity} collections?}}"
                                    description="dialog content"
                                    values={{
                                      counter: params.ids.length,
                                      displayQuantity: (
                                        <strong>{params.ids.length}</strong>
                                      )
                                    }}
                                  />
                                </DialogContentText>
                              )}
                            </ActionDialog> */}
                            <div
                              ref={unassignDialogRef}
                              id="voucher-details-unassign-products"
                            />
                            <ActionDialog
                              open={params.action === "remove"}
                              title={intl.formatMessage({
                                defaultMessage: "Delete Voucher",
                                description: "dialog header"
                              })}
                              confirmButtonState={voucherDeleteOpts.status}
                              onClose={closeModal}
                              variant="delete"
                              onConfirm={() =>
                                voucherDelete({
                                  variables: { id }
                                })
                              }
                            >
                              <DialogContentText>
                                <FormattedMessage
                                  defaultMessage="Are you sure you want to delete {voucherRuleName}?"
                                  description="dialog content"
                                  values={{
                                    voucherRuleName: (
                                      <strong>
                                        {maybe(
                                          () =>
                                            data?.voucherRule?.edges[0]?.node
                                              ?.name,
                                          "..."
                                        )}
                                      </strong>
                                    )
                                  }}
                                />
                              </DialogContentText>
                            </ActionDialog>
                          </>
                        );
                      }}
                    </TypedVoucherDetails>
                  )}
                </TypedVoucherDelete>
              )}
            </TypedVoucherUpdate>
          )}
        </TypedVoucherCataloguesAdd>
      )}
    </TypedVoucherCataloguesRemove>
  );
};
export default VoucherDetails;
