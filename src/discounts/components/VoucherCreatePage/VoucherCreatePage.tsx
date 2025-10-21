import Button from "@material-ui/core/Button";
import DialogContentText from "@material-ui/core/DialogContentText";
import ActionDialog from "@saleor/components/ActionDialog";
import AppHeader from "@saleor/components/AppHeader";
import AssignProductDialog from "@saleor/components/AssignProductDialog";
import CardSpacer from "@saleor/components/CardSpacer";
import { ConfirmButtonTransitionState } from "@saleor/components/ConfirmButton";
import Container from "@saleor/components/Container";
import Form from "@saleor/components/Form";
import Grid from "@saleor/components/Grid";
import PageHeader from "@saleor/components/PageHeader";
import SaveButtonBar from "@saleor/components/SaveButtonBar";
import { DEFAULT_INITIAL_SEARCH_DATA } from "@saleor/config";
import { useAssignedProductsQuery } from "@saleor/discounts/queries";
import { VoucherUrlQueryParams } from "@saleor/discounts/urls";
import {
  clearCheckedCollections,
  clearCheckedProducts,
  removeCollectionById,
  removeSkuBySku
} from "@saleor/discounts/views/helpers/conditionJson";
import { DiscountErrorFragment } from "@saleor/fragments/types/DiscountErrorFragment";
import useBulkActions from "@saleor/hooks/useBulkActions";
import useNavigator from "@saleor/hooks/useNavigator";
import { sectionNames } from "@saleor/intl";
import { maybe } from "@saleor/misc";
import useProductSearch from "@saleor/searches/useProductSearch";
import React, { useEffect, useState } from "react";
import { FormattedMessage } from "react-intl";
import { useIntl } from "react-intl";

import { useCollectionListQuery } from "../../../collections/queries";
import AssignVoucherCollectionDialog from "../../../components/AssignVoucherCollectionDialog/AssignVoucherCollectionDialog";
import useCollectionSearch from "../../../searches/useCollectionSearch";
import {
  DiscountValueTypeEnum,
  // VoucherActionTypesEnum,
  VoucherTypeEnum
} from "../../../types/globalTypes";
import { RequirementsPicker } from "../../types";
import VoucherDates from "../VoucherDates";
import VoucherInfo from "../VoucherInfo";
import { updateConditionField } from "../VoucherInfo/conditionUpdateHandler";
// import useCategorySearch from "@saleor/searches/useCategorySearch";
import useCategorySearch from "../../../searches/useCategorySearch";
// import AssignCategoriesDialog from "@saleor/components/AssignCategoryDialog";
// import AssignCategoryDialog from "../../../components/AssignCategoryDialog";
import { useRootCategoriesQuery } from "../../../categories/queries";
import AssignVoucherCategoryDialog from "../../../components/AssignVoucherCategoryDialog";
import useCustomerSearch from "@saleor/searches/useCustomerSearch";
import {
  clearCheckedBundles,
  clearCheckedCategories,
  clearCheckedCustomers,
  removeBundleBySku,
  removeCategoryById,
  removeCustomerByEmail
} from "../../views/helpers/conditionJson";
import AssignVoucherCustomerDialog from "../../../components/AssignVoucherCustomerDialog/AssignVoucherCustomerDialog";
import { useConditionJson } from "../VoucherInfo/useConditionJson";
import { useCustomerListQuery } from "../../../customers/queries";
import AssignBundleProductDialog from "../../../components/AssignBundleProductDialog";
import { useApolloClient } from "react-apollo";
import { collectionDetailsQuery } from "../../mutations";

export enum VoucherCreatePageTab {
  products = "products"
}

export function voucherCreatePageTab(tab: string): VoucherCreatePageTab {
  return tab === VoucherCreatePageTab.products
    ? VoucherCreatePageTab.products
    : VoucherCreatePageTab.products;
}
export interface FormData {
  applyOncePerCustomer: boolean;
  applyOncePerOrder: boolean;
  code: string;
  isDefaultCoupon: boolean;
  ruleName: string;
  ruleDescription: string;
  actionType: string;
  actionJson: string;
  conditionJson: string;
  usePerCustomer: string;
  maxUsage: string;
  isEnabled: boolean;
  freeProductQty: number;
  freeProductSku: string;
  freeProductIsMultiple: boolean;
  freeProductStepQuantity: number;
  validSku: string;
  countOfItemsEnabled: boolean;
  minCount: number;
  maxCount: number;
  checkoutTotalEnabled: boolean;
  minAmount: number;
  maxAmount: number;
  discountType: DiscountValueTypeEnum;
  endDate: string;
  endTime: string;
  hasEndDate: boolean;
  hasUsageLimit: boolean;
  minCheckoutItemsQuantity: string;
  minSpent: string;
  requirementsPicker: RequirementsPicker;
  startDate: string;
  startTime: string;
  type: VoucherTypeEnum;
  usageLimit: string;
  value: number;
}

export interface VoucherCreatePageProps {
  defaultCurrency: string;
  disabled: boolean;
  errors: DiscountErrorFragment[];
  saveButtonBarState: ConfirmButtonTransitionState;
  onBack: () => void;
  onSubmit: (data: FormData) => void;
  closeModal: () => void;
  params: VoucherUrlQueryParams;
  openModal: any;
}

const VoucherCreatePage: React.FC<VoucherCreatePageProps> = ({
  params,
  openModal,
  defaultCurrency,
  disabled,
  errors,
  saveButtonBarState,
  onBack,
  onSubmit,
  closeModal
}) => {
  const intl = useIntl();
  const apolloClient = useApolloClient();

  const {
    data: assignedProductsData,
    loading: assignedProductsLoading
  } = useAssignedProductsQuery({
    displayLoader: true,
    variables: { first: 100 }
  });

  const {
    data: assignedBundlesData,
    loading: assignedBundlesLoading
  } = useAssignedProductsQuery({
    displayLoader: true,
    variables: { first: 100 }
  });

  const {
    data: assignedCollectionsData,
    loading: assignedCollectionsLoading
  } = useCollectionListQuery({
    displayLoader: true,
    variables: { first: 100 }
  });

  const {
    data: assignedCategoriesData,
    loading: assignedCategoriesLoading
  } = useRootCategoriesQuery({
    displayLoader: true,
    variables: { first: 100 }
  });

  const {
    loadMore: loadMoreProducts,
    search: searchProducts,
    result: searchProductsOpts
  } = useProductSearch({
    variables: DEFAULT_INITIAL_SEARCH_DATA
  });
  // console.log("assignedProductsData===", assignedProductsData);

  const {
    loadMore: loadMoreCollections,
    search: searchCollections,
    result: searchCollectionsOpts
  } = useCollectionSearch({
    variables: DEFAULT_INITIAL_SEARCH_DATA
  });

  const {
    loadMore: loadMoreCategories,
    search: searchCategories,
    result: searchCategoriesOpts
  } = useCategorySearch({
    variables: DEFAULT_INITIAL_SEARCH_DATA
  });

  const {
    loadMore: loadMoreCustomers,
    result: searchCustomersOpts,
    search: searchCustomers
  } = useCustomerSearch({
    variables: DEFAULT_INITIAL_SEARCH_DATA
  });

  const {
    data: assignedCustomersData,
    loading: assignedCustomersLoading
  } = useCustomerListQuery({
    displayLoader: true,
    variables: { first: 100 }
  });

  const navigate = useNavigator();

  const [assignedCollectionList, setAssignedCollectionList] = useState<any>([])

  const getCollections = (ids) => {
    setAssignedCollectionList([])
    Array.isArray(ids) && ids.map(async (id) => {
      const collectionResponse = await apolloClient.query<any, any>({
        query: collectionDetailsQuery,
        variables: { id }
      });
      setAssignedCollectionList(prev => {
        return [...prev, collectionResponse?.data?.collection]
      })
    })
  }

  // console.log("searchCollectionsOpts===", searchCollectionsOpts);
  // console.log("products===", products);
  // console.log("searchProductsOpts===", searchProductsOpts);

  // const [isCollectionModal, setIsCollectionModal] = useState(false);

  const { isSelected, listElements, reset, toggle, toggleAll } = useBulkActions(
    params.ids
  );
  const {
    isSelected: isSelectedCollection,
    listElements: collectionListElements,
    reset: collectionReset,
    toggle: collectionToggle,
    toggleAll: collectionToggleAll
  } = useBulkActions(params.ids);
  const {
    isSelected: isSelectedCategory,
    listElements: categoryListElements,
    reset: categoryReset,
    toggle: categoryToggle,
    toggleAll: categoryToggleAll
  } = useBulkActions(params.ids);

  const {
    isSelected: isSelectedCustomer,
    listElements: customerListElements,
    reset: customerReset,
    toggle: customerToggle,
    toggleAll: customerToggleAll
  } = useBulkActions(params.ids);

  const {
    isSelected: isSelectedBundle,
    listElements: bundleListElements,
    reset: bundleReset,
    toggle: bundleToggle,
    toggleAll: bundleToggleAll
  } = useBulkActions(params.ids);

  const initialForm: FormData = {
    actionJson: "",
    actionType: "",
    applyOncePerCustomer: false,
    applyOncePerOrder: false,
    checkoutTotalEnabled: false,
    code: "",
    conditionJson: "",
    countOfItemsEnabled: false,
    discountType: DiscountValueTypeEnum.FIXED,
    endDate: "",
    endTime: "",
    freeProductIsMultiple: false,
    freeProductQty: 1,
    freeProductSku: "",
    freeProductStepQuantity: 1,
    hasEndDate: false,
    hasUsageLimit: false,
    isDefaultCoupon: false,
    isEnabled: true,
    maxAmount: 0,
    maxCount: 0,
    maxUsage: "",
    minAmount: 0,
    minCheckoutItemsQuantity: "0",
    minCount: 0,
    minSpent: "0",
    requirementsPicker: RequirementsPicker.NONE,
    ruleDescription: "",
    ruleName: "",
    startDate: "",
    startTime: "",
    type: VoucherTypeEnum.ENTIRE_ORDER,
    usageLimit: "0",
    usePerCustomer: "",
    validSku: "",
    value: 0
  };

  const canOpenBulkActionDialog = maybe(() => listElements.length > 0);
  const canOpenBulkActionDialogCollection = maybe(
    () => collectionListElements.length > 0
  );
  const canOpenBulkActionDialogCategory = maybe(
    () => categoryListElements.length > 0
  );
  const isUnassignProductsDialogOpen =
    params.action === "unassign-product" && canOpenBulkActionDialog;
  const isUnassignCollectionsDialogOpen =
    params.action === "unassign-collection" &&
    canOpenBulkActionDialogCollection;
  const isUnassignCategoriesDialogOpen =
    params.action === "unassign-category" && canOpenBulkActionDialogCategory;

  // const collectionSubmit = item => {};

  // const handleCollectionsUnassign = (ids: string[]) =>
  //   saleCataloguesRemove({
  //     variables: {
  //       ...paginationState,
  //       id,
  //       input: {
  //         collections: ids
  //       }
  //     }
  //   });

  return (
    <Form initial={initialForm} onSubmit={onSubmit}>
      {({ change, data, hasChanged, submit, set, triggerChange }) => {
        const [conditionData] = useConditionJson(data.conditionJson);

        const assignedSku = maybe(
          () => conditionData?.values[0].validOnSku,
          []
        );

        const filtered = assignedProductsData?.products?.edges?.filter(
          product =>
            assignedSku &&
            assignedSku?.findIndex(
              sku => sku === product?.node?.variants?.[0]?.sku
            ) >= 0
        );

        const assignedBundleSku = maybe(
          () => conditionData?.values[0].validOnBundle,
          []
        );

        const assignedBundleArray =
          assignedBundleSku ? Object.keys(assignedBundleSku) : [];

        const filteredBundles = assignedBundleArray.map(sku => ({ sku: sku, minQuantity: assignedBundleSku[sku] }))
        const assignedCollarray = maybe(
          () => conditionData?.values[0].validOnCollectionIds,
          []
        );
        const assignedColl = assignedCollarray?.map(item => {
          let x = "Collection:" + item;
          x = btoa(x);
          return x;
        });

        useEffect(() => {
          if (assignedColl) {
            getCollections(assignedColl)
          }
        }, [JSON.stringify(assignedColl)])

        const assignedCatarray = maybe(
          () => conditionData?.values[0].validOnCategoryIds,
          []
        );
        const assignedCat = assignedCatarray?.map(item => {
          let x = "Category:" + item;
          x = btoa(x);
          return x;
        });
        const filteredCategory = assignedCategoriesData?.categories?.edges?.filter(
          category =>
            assignedCat &&
            assignedCat?.findIndex(id => id === category?.node?.id) >= 0
        );

        const assignedEmail = maybe(
          () => conditionData?.values[0].validOnEmail,
          []
        );

        // const filteredCustomer = assignedCustomersData?.customers?.edges?.filter(
        //   customer =>
        //     assignedEmail &&
        //     assignedEmail?.findIndex(
        //       email => email === customer?.node?.email
        //     ) >= 0
        // );
        // const filteredBundle = assignedCustomersData?.customers?.edges?.filter(
        //   customer =>
        //     assignedEmail &&
        //     assignedEmail?.findIndex(
        //       email => email === customer?.node?.email
        //     ) >= 0
        // );
        // console.log("bundleListElements =", bundleListElements)
        // console.log("customerListElements =", customerListElements)

        return (
          <Container>
            {/* {console.log("data=", data)} */}
            <AppHeader onBack={onBack}>
              {intl.formatMessage(sectionNames.vouchers)}
            </AppHeader>
            <PageHeader
              title={intl.formatMessage({
                defaultMessage: "Create Voucher",
                description: "page header",
                id: "page_header"
              })}
            />
            <Grid>
              <div>
                <VoucherInfo
                  hideValidOnBundle
                  params={params}
                  data={data}
                  errors={errors}
                  disabled={disabled}
                  onChange={change}
                  variant="create"
                  set={set}
                  triggerChange={triggerChange}
                  isChecked={isSelected}
                  selected={listElements.length}
                  toggle={toggle}
                  toggleAll={toggleAll}
                  isSelectedCollection={isSelectedCollection}
                  isSelectedCategory={isSelectedCategory}
                  collectionListElements={collectionListElements.length}
                  categoryListElements={categoryListElements.length}
                  collectionToggle={collectionToggle}
                  categoryToggle={categoryToggle}
                  collectionToggleAll={collectionToggleAll}
                  categoryToggleAll={categoryToggleAll}
                  onCollectionAssign={() => openModal("assign-collection")}
                  onProductAssign={() => openModal("assign-product")}
                  onCategoryAssign={() => openModal("assign-category")}
                  showValidOnCategory={false}
                  onProductUnassign={(id, sku: string[]) => {
                    removeSkuBySku(data, set, triggerChange, sku);
                    if (isSelected(id)) {
                      toggle(id);
                    }
                  }}
                  onCollectionUnassign={(id: string[]) => {
                    removeCollectionById(data, set, triggerChange, id);
                    if (isSelectedCollection(id)) {
                      collectionToggle(id);
                    }
                  }}
                  onCategoryUnassign={(id: string[]) => {
                    removeCategoryById(data, set, triggerChange, id);
                    if (isSelectedCategory(id)) {
                      categoryToggle(id);
                    }
                  }}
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
                  collectionListToolbar={
                    <Button
                      color="primary"
                      onClick={() =>
                        openModal("unassign-collection", {
                          ids: collectionListElements
                        })
                      }
                    >
                      <FormattedMessage
                        defaultMessage="Unassign"
                        description="unassign collection from voucher, button"
                        id="voucherDetailsUnassignCollection"
                      />
                    </Button>
                  }
                  categoryListToolbar={
                    <Button
                      color="primary"
                      onClick={() =>
                        openModal("unassign-category", {
                          ids: categoryListElements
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
                  // onCollectionClick={id => () => navigate(collectionUrl(id))}
                  assignedProductsData={assignedProductsData}
                  assignedProductsLoading={assignedProductsLoading}
                  assignedCollectionsData={assignedCollectionsData}
                  assignedCollectionsLoading={assignedCollectionsLoading}
                  assignedCategoriesData={assignedCategoriesData}
                  assignedCategoriesLoading={assignedCategoriesLoading}
                  customerListToolbar={
                    <Button
                      color="primary"
                      onClick={() =>
                        openModal("unassign-customer", {
                          emails: customerListElements
                        })
                      }
                    >
                      <FormattedMessage
                        defaultMessage="Unassign"
                        description="unassign customer from voucher, button"
                        id="voucherDetailsUnassignCustomer"
                      />
                    </Button>
                  }
                  isSelectedCustomer={isSelectedCustomer}
                  assignedCustomersData={assignedCustomersData}
                  assignedCustomersLoading={assignedCustomersLoading}
                  customerListElements={customerListElements.length}
                  customerToggle={customerToggle}
                  customerToggleAll={customerToggleAll}
                  onCustomerAssign={() => openModal("assign-customer")}
                  onCustomerUnassign={(email: string) => {
                    removeCustomerByEmail(data, set, triggerChange, email);
                    if (isSelectedCustomer(email)) {
                      customerToggle(email);
                    }
                  }}
                  isSelectedBundle={isSelectedBundle}
                  assignedBundlesData={assignedBundlesData}
                  assignedBundlesLoading={assignedBundlesLoading}
                  bundleListElements={bundleListElements.length}
                  bundleToggle={bundleToggle}
                  bundleToggleAll={bundleToggleAll}
                  onBundleAssign={() => openModal("assign-bundle")}
                  onBundleUnassign={(sku: string) => {
                    removeBundleBySku(data, set, triggerChange, sku);
                    if (isSelectedBundle(sku)) {
                      bundleToggle(sku);
                    }
                  }}
                  bundleListToolbar={
                    <Button
                      color="primary"
                      onClick={() =>
                        openModal("unassign-bundle", {
                          ids: bundleListElements
                        })
                      }
                    >
                      <FormattedMessage
                        defaultMessage="Unassign"
                        description="unassign bundle from voucher, button"
                        id="voucherDetailsUnassignBundle"
                      />
                    </Button>
                  }
                  assignedCollectionList={assignedCollectionList}
                />
                {/* <CardSpacer />
                <VoucherActionTypes
                  data={data}
                  disabled={disabled}
                  errors={errors}
                  onChange={change}
                />
                <CardSpacer /> */}
                {/* {data.actionType.toString() ===
                  VoucherActionTypesEnum.ADD_DISCOUNT && (
                  <>
                    <VoucherValue
                    data={data}
                    disabled={disabled}
                    defaultCurrency={defaultCurrency}
                    errors={errors}
                    onChange={change}
                    variant="create"
                  />
                  </>
                )} */}
                {/* {data.actionType.toString() ===
                  VoucherActionTypesEnum.ADD_PRODUCTS && (
                  <>
                    <VoucherFreeProducts 
                    data={data}
                    errors={errors}
                    freeProducts={freeProducts}
                    disabled={disabled}
                    onChange={change}
                    variant="create"
                  />
                  </>
                )} */}
                {/* <CardSpacer />
                <VoucherRequirements
                  data={data}
                  add={addSkuToRequirement}
                  remove={removeSkuFromRequirement}
                  products={products}
                  disabled={disabled}
                  defaultCurrency={defaultCurrency}
                  errors={errors}
                  onChange={change}
                /> */}
                {/* <CardSpacer />
                <VoucherLimits
                  data={data}
                  disabled={disabled}
                  defaultCurrency={defaultCurrency}
                  errors={errors}
                  onChange={change}
                /> */}
                <CardSpacer />
                <VoucherDates
                  data={data}
                  disabled={disabled}
                  defaultCurrency={defaultCurrency}
                  errors={errors}
                  onChange={change}
                />
              </div>
            </Grid>
            <SaveButtonBar
              disabled={disabled || !hasChanged}
              onCancel={onBack}
              onSave={submit}
              state={saveButtonBarState}
            />

            {params.action === "assign-product" && (
              <AssignProductDialog
                confirmButtonState="default"
                hasMore={
                  searchProductsOpts.data?.search &&
                  searchProductsOpts.data?.search?.pageInfo?.hasNextPage
                }
                open={params.action === "assign-product"}
                onFetch={searchProducts}
                onFetchMore={loadMoreProducts}
                loading={searchProductsOpts.loading}
                onClose={closeModal}
                onSubmit={products => {
                  const productArrayOfSkus: string[][] = products.map(product =>
                    product.variants?.map(variant => variant?.sku)
                  );
                  const productSkus: string[] = productArrayOfSkus.flat();
                  const updatedConditionData = updateConditionField(data, {
                    fieldName: "valid_on_skus",
                    updateType: "ASSIGNED_PRODUCTS",
                    updatedValue: productSkus
                  }) as FormData;
                  set(updatedConditionData);
                  triggerChange();

                  closeModal();
                }}
                products={maybe(() =>
                  searchProductsOpts.data.search.edges
                    .map(edge => edge.node)
                    .filter(suggestedProduct => suggestedProduct.id)
                    .filter(item => item?.isPublished)
                )}
                selectedItems={maybe(
                  () => filtered?.map(item => item.node),
                  []
                )}
              />
            )}
            {params.action === "assign-collection" && (
              <AssignVoucherCollectionDialog
                confirmButtonState="default"
                hasMore={
                  searchCollectionsOpts.data?.search.pageInfo.hasNextPage
                }
                open={params.action === "assign-collection"}
                onFetch={searchCollections}
                onFetchMore={loadMoreCollections}
                loading={searchCollectionsOpts.loading}
                onClose={closeModal}
                onSubmit={collections => {
                  const collectionIds: number[] = collections.map(
                    collection => {
                      let x = atob(collection.id);
                      if (x.includes(":")) {
                        x = x.slice(x.indexOf(":") + 1);
                      }
                      return Number(x);
                    }
                  );
                  const updatedConditionData = updateConditionField(data, {
                    fieldName: "valid_on_collections",
                    updateType: "ASSIGNED_COLLECTIONS",
                    updatedValue: collectionIds
                  }) as FormData;
                  set(updatedConditionData);
                  triggerChange();

                  closeModal();
                }}
                collections={maybe(() =>
                  searchCollectionsOpts.data.search.edges
                    .map(edge => edge.node)
                    .filter(suggestedCategory => suggestedCategory.id)
                    .filter(item => item?.isPublished)
                )}
                selectedItems={maybe(
                  () => assignedCollectionList,
                  []
                )}
              />
            )}
            {/* {params.action === "assign-category" && ( */}
            <AssignVoucherCategoryDialog
              confirmButtonState="default"
              hasMore={searchCategoriesOpts.data?.search.pageInfo.hasNextPage}
              open={params.action === "assign-category"}
              onFetch={searchCategories}
              onFetchMore={loadMoreCategories}
              loading={searchCategoriesOpts.loading}
              onClose={closeModal}
              onSubmit={categories => {
                const categoryIds: number[] = categories.map(category => {
                  let x = atob(category.id);
                  if (x.includes(":")) {
                    x = x.slice(x.indexOf(":") + 1);
                  }
                  return Number(x);
                });
                const updatedConditionData = updateConditionField(data, {
                  fieldName: "valid_on_categories",
                  updateType: "ASSIGNED_CATEGORIES",
                  updatedValue: categoryIds
                }) as FormData;
                set(updatedConditionData);
                triggerChange();

                closeModal();
              }}
              categories={maybe(
                () =>
                  searchCategoriesOpts.data.search.edges.map(edge => edge.node)
                // .filter(suggestedCategory => suggestedCategory.id)
              )}
              selectedItems={maybe(
                () => filteredCategory?.map(item => item.node),
                []
              )}
            />
            {/* )} */}

            {isUnassignCollectionsDialogOpen && (
              <ActionDialog
                open={isUnassignCollectionsDialogOpen}
                title={intl.formatMessage({
                  defaultMessage: "Unassign collections From Voucher",
                  description: "dialog header",
                  id: "dialogue_header"
                })}
                confirmButtonState="default"
                onClose={closeModal}
                onConfirm={() => {
                  try {
                    const checkedCollections = Array.isArray(assignedCollectionList) && assignedCollectionList.filter(
                      collection => isSelectedCollection(collection.id)
                    );
                    // const checkedCollections = checkedCollectionsEdges.map(
                    //   edge => edge.node
                    // );
                    clearCheckedCollections(
                      data,
                      set,
                      triggerChange,
                      checkedCollections
                    );
                    collectionReset();
                  } catch (error) {
                    console.error(error);
                  }
                  closeModal();
                }}
              >
                {canOpenBulkActionDialogCollection && (
                  <DialogContentText>
                    <FormattedMessage
                      defaultMessage="{counter,plural,one{Are you sure you want to unassign this collection?} other{Are you sure you want to unassign {displayQuantity} collecions?}}"
                      description="dialog content"
                      id="dialog_content"
                      values={{
                        counter: collectionListElements.length,
                        displayQuantity: (
                          <strong>{collectionListElements.length}</strong>
                        )
                      }}
                    />
                  </DialogContentText>
                )}
              </ActionDialog>
            )}
            {isUnassignCategoriesDialogOpen && (
              <ActionDialog
                open={isUnassignCategoriesDialogOpen}
                title={intl.formatMessage({
                  defaultMessage: "Unassign categories From Voucher",
                  description: "dialog header",
                  id: "dialogue_header"
                })}
                confirmButtonState="default"
                onClose={closeModal}
                onConfirm={() => {
                  try {
                    const checkedCategoriesEdges = assignedCategoriesData?.categories?.edges?.filter(
                      category => isSelectedCategory(category.node.id)
                    );
                    const checkedCategories = checkedCategoriesEdges.map(
                      edge => edge.node
                    );
                    clearCheckedCategories(
                      data,
                      set,
                      triggerChange,
                      checkedCategories
                    );
                    categoryReset();
                  } catch (error) {
                    console.error(error);
                  }
                  closeModal();
                }}
              >
                {canOpenBulkActionDialogCategory && (
                  <DialogContentText>
                    <FormattedMessage
                      defaultMessage="{counter,plural,one{Are you sure you want to unassign this category?} other{Are you sure you want to unassign {displayQuantity} categories?}}"
                      description="dialog content"
                      id="dialog_content"
                      values={{
                        counter: categoryListElements.length,
                        displayQuantity: (
                          <strong>{categoryListElements.length}</strong>
                        )
                      }}
                    />
                  </DialogContentText>
                )}
              </ActionDialog>
            )}

            {isUnassignProductsDialogOpen && (
              <ActionDialog
                open={isUnassignProductsDialogOpen}
                title={intl.formatMessage({
                  defaultMessage: "Unassign Products From Voucher",
                  description: "dialog header",
                  id: "Dialog_header"
                })}
                confirmButtonState="default"
                onClose={closeModal}
                onConfirm={() => {
                  try {
                    const checkedProductsEdges = assignedProductsData?.products?.edges?.filter(
                      product => isSelected(product.node.id)
                    );
                    const checkedProducts = checkedProductsEdges.map(
                      edge => edge.node
                    );
                    clearCheckedProducts(
                      data,
                      set,
                      triggerChange,
                      checkedProducts
                    );
                    reset();
                  } catch (error) {
                    console.error(error);
                  }
                  closeModal();
                }}
              >
                {canOpenBulkActionDialog && (
                  <DialogContentText>
                    <FormattedMessage
                      defaultMessage="{counter,plural,one{Are you sure you want to unassign this product?} other{Are you sure you want to unassign {displayQuantity} products?}}"
                      description="dialog content"
                      id="dialog_content"
                      values={{
                        counter: listElements.length,
                        displayQuantity: <strong>{listElements.length}</strong>
                      }}
                    />
                  </DialogContentText>
                )}
              </ActionDialog>
            )}

            <AssignVoucherCustomerDialog
              confirmButtonState="default"
              hasMore={searchCustomersOpts.data?.search.pageInfo.hasNextPage}
              open={params.action === "assign-customer"}
              onFetch={searchCustomers}
              onFetchMore={loadMoreCustomers}
              loading={searchCustomersOpts.loading}
              onClose={closeModal}
              onSubmit={customers => {
                const updatedConditionData = updateConditionField(data, {
                  fieldName: "valid_on_customers",
                  updateType: "ASSIGNED_CUSTOMERS",
                  updatedValue: customers
                });
                set(updatedConditionData);
                triggerChange();

                closeModal();
              }}
              customers={maybe(() =>
                searchCustomersOpts.data.search.edges.map(edge => edge.node)
              )}
              selectedItems={assignedEmail}
            />

            <ActionDialog
              open={params.action === "unassign-customer"}
              title={intl.formatMessage({
                defaultMessage: "Unassign customers From Voucher",
                description: "dialog header",
                id: "dialogue_header"
              })}
              confirmButtonState="default"
              onClose={closeModal}
              onConfirm={() => {
                try {
                  const checkedCustomersEdges = assignedEmail.filter(email =>
                    isSelectedCustomer(email)
                  );
                  // const checkedCustomers = checkedCustomersEdges.map(
                  //   edge => edge.node
                  // );
                  // console.log("checkedCustomers =", checkedCustomersEdges);
                  clearCheckedCustomers(
                    data,
                    set,
                    triggerChange,
                    checkedCustomersEdges
                    // checkedCustomers
                  );
                  customerReset();
                } catch (error) {
                  console.error(error);
                }
                closeModal();
              }}
            >
              {customerListElements.length > 0 && (
                <DialogContentText>
                  <FormattedMessage
                    defaultMessage="{counter,plural,one{Are you sure you want to unassign this customer?} other{Are you sure you want to unassign {displayQuantity} customers?}}"
                    description="dialog content"
                    id="dialog_content"
                    values={{
                      counter: customerListElements.length,
                      displayQuantity: (
                        <strong>{customerListElements.length}</strong>
                      )
                    }}
                  />
                </DialogContentText>
              )}
            </ActionDialog>

            <AssignBundleProductDialog
              confirmButtonState="default"
              hasMore={
                searchProductsOpts.data?.search &&
                searchProductsOpts.data?.search?.pageInfo?.hasNextPage
              }
              open={params.action === "assign-bundle"}
              onFetch={searchProducts}
              onFetchMore={loadMoreProducts}
              loading={searchProductsOpts.loading}
              onClose={closeModal}
              onSubmit={products => {
                let bundleObject = {};
                products.map(product => {
                  const sku = product?.sku;
                  bundleObject[sku] = product?.minQuantity;
                });
                // const productSkus: string[] = productArrayOfSkus.flat();
                const updatedConditionData = updateConditionField(data, {
                  fieldName: "valid_on_bundles",
                  updateType: "ASSIGNED_BUNDLES",
                  updatedValue: bundleObject
                }) as FormData;
                set(updatedConditionData);
                triggerChange();

                closeModal();
              }}
              products={maybe(() =>
                searchProductsOpts.data.search.edges
                  .map(edge => edge.node)
                  .filter(suggestedProduct => suggestedProduct.id)
                  .filter(item => item?.isPublished)
              )}
              selectedItems={filteredBundles ? filteredBundles : []}
              data={data}
            />

            <ActionDialog
              open={params.action === "unassign-bundle"}
              title={intl.formatMessage({
                defaultMessage: "Unassign Bundles From Voucher",
                description: "dialog header",
                id: "Dialog_header"
              })}
              confirmButtonState="default"
              onClose={closeModal}
              onConfirm={() => {
                try {
                  const checkedProducts = assignedBundleArray.filter(sku =>
                    isSelectedBundle(sku)
                  );
                  clearCheckedBundles(
                    data,
                    set,
                    triggerChange,
                    checkedProducts
                  );
                  bundleReset();
                } catch (error) {
                  console.error(error);
                }
                closeModal();
              }}
            >
              {bundleListElements.length > 0 && (
                <DialogContentText>
                  <FormattedMessage
                    defaultMessage="{counter,plural,one{Are you sure you want to unassign this bundle?} other{Are you sure you want to unassign {displayQuantity} bundles?}}"
                    description="dialog content"
                    id="dialog_content"
                    values={{
                      counter: bundleListElements.length,
                      displayQuantity: (
                        <strong>{bundleListElements.length}</strong>
                      )
                    }}
                  />
                </DialogContentText>
              )}
            </ActionDialog>
          </Container>
        );
      }}
    </Form>
  );
};
VoucherCreatePage.displayName = "VoucherCreatePage";
export default VoucherCreatePage;
