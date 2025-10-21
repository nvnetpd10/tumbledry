import { useMutation } from "@apollo/react-hooks";
import {
  Button,
  Card,
  CardContent,
  FormGroup,
  TextField
} from "@material-ui/core";
import DialogContentText from "@material-ui/core/DialogContentText";
// import { CodeRounded } from "@material-ui/icons";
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
import {
  useAssignedProductsQuery
  // useVoucherRulesListQuery
} from "@saleor/discounts/queries";
import {
  VoucherUrlDialog,
  VoucherUrlQueryParams
} from "@saleor/discounts/urls";
import {
  clearCheckedCollections,
  clearCheckedProducts,
  removeCollectionById,
  removeSkuBySku
} from "@saleor/discounts/views/helpers/conditionJson";
// import { Tab } from "@saleor/components/Tab";
// import { RequirementsPicker } from "@saleor/discounts/types";
import { DiscountErrorFragment } from "@saleor/fragments/types/DiscountErrorFragment";
import useBulkActions from "@saleor/hooks/useBulkActions";
import useNavigator from "@saleor/hooks/useNavigator";
// import VoucherLimits from "../VoucherLimits";
// import VoucherRequirements from "../VoucherRequirements";
// import VoucherSummary from "../VoucherSummary";
// import VoucherValue from "../VoucherValue";
import useNotifier from "@saleor/hooks/useNotifier";
import { sectionNames } from "@saleor/intl";
import { SearchProducts_search_edges_node } from "@saleor/searches/types/SearchProducts";
import { ApolloQueryResult } from "apollo-client";
import gql from "graphql-tag";
// import { create } from "lodash";
import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom";
import { useIntl } from "react-intl";
import { FormattedMessage } from "react-intl";
import { useRootCategoriesQuery } from "../../../categories/queries";

import { useCollectionListQuery } from "../../../collections/queries";
import AssignVoucherCategoryDialog from "../../../components/AssignVoucherCategoryDialog";
import AssignVoucherCollectionDialog from "../../../components/AssignVoucherCollectionDialog/AssignVoucherCollectionDialog";
import { maybe, splitDateTime } from "../../../misc";
import useCategorySearch from "../../../searches/useCategorySearch";
import useCollectionSearch from "../../../searches/useCollectionSearch";
import { ListProps, TabListActions } from "../../../types";
import { collectionDetailsQuery, useVoucherDuplicate } from "../../mutations";
// import {
//   DiscountValueTypeEnum,
//   VoucherTypeEnum
// } from "../../../types/globalTypes";
import {
  VoucherDetailsVariables,
  VoucherRuleDetails,
  VoucherRuleDetails_details_edges_node_details
} from "../../types/VoucherDetails";
import { voucherUrl } from "../../urls";
import {
  clearCheckedBundles,
  clearCheckedCategories,
  clearCheckedCustomers,
  removeBundleBySku,
  removeCategoryById,
  removeCustomerByEmail
} from "../../views/helpers/conditionJson";
// import DiscountCategories from "../DiscountCategories";
// import DiscountCollections from "../DiscountCollections";
import DiscountDates from "../DiscountDates";
import VoucherInfo from "../VoucherInfo";
import { updateConditionField } from "../VoucherInfo/conditionUpdateHandler";
import { useConditionJson } from "../VoucherInfo/useConditionJson";
import useCustomerSearch from "@saleor/searches/useCustomerSearch";
import { useCustomerListQuery } from "../../../customers/queries";
import AssignVoucherCustomerDialog from "../../../components/AssignVoucherCustomerDialog/AssignVoucherCustomerDialog";
import AssignBundleProductDialog from "../../../components/AssignBundleProductDialog";
import { useApolloClient } from "react-apollo";

export enum VoucherDetailsPageTab {
  categories = "categories",
  collections = "collections",
  products = "products"
}

export function voucherDetailsPageTab(tab: string): VoucherDetailsPageTab {
  return tab === VoucherDetailsPageTab.products
    ? VoucherDetailsPageTab.products
    : tab === VoucherDetailsPageTab.collections
      ? VoucherDetailsPageTab.collections
      : VoucherDetailsPageTab.categories;
}

export interface VoucherDetailsPageFormData {
  // applyOncePerCustomer: boolean;
  // applyOncePerOrder: boolean;
  code: string;
  isDefaultCoupon: boolean;
  ruleName: string;
  // actionType: string;
  actionJson: string;
  conditionJson: string;
  usePerCustomer: string;
  maxUsage: string;
  isEnabled: boolean;
  // freeProductQty: number;
  // freeProductSku: string;
  ruleDescription: string;
  // freeProductIsMultiple: boolean;
  // freeProductStepQuantity: number;
  // validSku: string;
  // countOfItemsEnabled: boolean;
  // minCount: number;
  // maxCount: number;
  // checkoutTotalEnabled: boolean;
  // minAmount: number;
  // maxAmount: number;
  // discountType: DiscountValueTypeEnum;
  endDate: string;
  endTime: string;
  hasEndDate: boolean;
  // hasUsageLimit: boolean;
  // minSpent: string;
  // minCheckoutItemsQuantity: string;
  // requirementsPicker: RequirementsPicker;
  startDate: string;
  startTime: string;
  // type: VoucherTypeEnum;
  // usageLimit: string;
  // value: number;
}

export interface VoucherDetailsPageProps
  extends Pick<ListProps, Exclude<keyof ListProps, "onRowClick">>,
  TabListActions<
    | "customerListToolbar"
    | "categoryListToolbar"
    | "collectionListToolbar"
    | "productListToolbar"
  > {
  activeTab: VoucherDetailsPageTab;
  defaultCurrency: string;
  errors: DiscountErrorFragment[];
  saveButtonBarState: ConfirmButtonTransitionState;
  voucher: VoucherRuleDetails_details_edges_node_details;
  // links: VoucherRulesList_voucherRule_edges_node_links_edges_node;
  onBack: () => void;
  onCategoryAssign: () => void;
  onCategoryUnassign: (id: string) => void;
  onCategoryClick: (id: string) => () => void;
  onCollectionAssign: () => void;
  onCollectionUnassign: (id: string) => void;
  onCollectionClick: (id: string) => () => void;
  onCountryAssign: () => void;
  onCountryUnassign: (code: string) => void;
  onProductAssign: () => void;
  onProductUnassign: (id: string) => void;
  onProductClick: (id: string) => () => void;
  onRemove: () => void;
  onSubmit: (data: VoucherDetailsPageFormData) => void;
  onTabClick: (index: VoucherDetailsPageTab) => void;
  assignDialogRef: React.MutableRefObject<HTMLDivElement>;
  assignSubmitToCatalogHandler: (
    products: SearchProducts_search_edges_node[]
  ) => void;
  assignConfirmStatus: ConfirmButtonTransitionState;
  searchedProducts: SearchProducts_search_edges_node[];
  openModal: (
    action: VoucherUrlDialog,
    newParams?: VoucherUrlQueryParams
  ) => void;
  closeModal: () => void;
  isSearchLoading: boolean;
  refetch: (
    variables?: VoucherDetailsVariables
  ) => Promise<ApolloQueryResult<VoucherRuleDetails>>;
  loadMoreProducts: () => void;
  searchProducts: (query: string) => void;
  isAssignProductOpen: boolean;
  hasMoreProductSearch: boolean;
  isUnassignProductsDialogOpen: boolean;
  unassignDialogRef: React.MutableRefObject<HTMLDivElement>;
  unAssignConfirmStatus: ConfirmButtonTransitionState;
  canOpenBulkActionDialog: boolean;
  params: VoucherUrlQueryParams;
  handleProductsUnassign: (ids: string[]) => Promise<any>;
  listElements: string[];
  reset: () => void;
}

// const CategoriesTab = Tab(VoucherDetailsPageTab.categories);
// const CollectionsTab = Tab(VoucherDetailsPageTab.collections);
// const ProductsTab = Tab(VoucherDetailsPageTab.products);

const VoucherDetailsPage: React.FC<VoucherDetailsPageProps> = ({
  handleProductsUnassign,
  params,
  canOpenBulkActionDialog,
  unAssignConfirmStatus,
  isUnassignProductsDialogOpen,
  unassignDialogRef,
  hasMoreProductSearch,
  isAssignProductOpen,
  searchProducts,
  loadMoreProducts,
  closeModal,
  openModal,
  isSearchLoading,
  searchedProducts,
  assignSubmitToCatalogHandler,

  assignDialogRef,
  assignConfirmStatus,
  // activeTab,
  defaultCurrency,
  disabled,
  errors,
  saveButtonBarState,
  voucher,
  // links,
  onBack,
  refetch,
  // onCategoryAssign,
  // onCategoryClick,
  // onCategoryUnassign,
  // onCountryAssign,
  // onCountryUnassign,
  // onCollectionAssign,
  // onCollectionClick,
  // onCollectionUnassign,
  onProductAssign,
  // onProductClick,
  onProductUnassign,
  // onTabClick,
  onRemove,
  onSubmit,
  toggle,
  toggleAll,
  reset,
  selected,
  isChecked,
  // categoryListToolbar,
  // collectionListToolbar,
  productListToolbar
}) => {
  const intl = useIntl();
  const notify = useNotifier();
  const navigate = useNavigator();
  const apolloClient = useApolloClient();
  // const [duplicateData, setDuplicateData] = useState({
  //   actionJson: "",
  //   conditionJson: "",
  //   ruleDescription: "",
  //   endDate: "",
  //   isDefaultCoupon: "",
  //   isEnabled: "",
  //   maxUsage: "",
  //   ruleName: "",
  //   startDate: "",
  //   usePerCustomer: ""
  // });
  // const [pagination, setPagination] = React.useState<{
  //   first?: number;
  //   last?: number;
  //   after?: string;
  //   before?: string;
  // }>({
  //   first: 100
  // });
  const {
    data: assignedProductsData,
    loading: assignedProductsLoading,
    fetchMore
  } = useAssignedProductsQuery({
    displayLoader: true,
    variables: {
      first: 100,
      after: null
    }
  });

  const {
    data: assignedBundlesData,
    loading: assignedBundlesLoading,
    fetchMore: fetchMoreBundle
  } = useAssignedProductsQuery({
    displayLoader: true,
    variables: {
      first: 100,
      after: null
    }
  });

  const {
    data: assignedCategoriesData,
    loading: assignedCategoriesLoading
  } = useRootCategoriesQuery({
    displayLoader: true,
    variables: { first: 100 }
  });

  const {
    loadMore: loadMoreCategories,
    search: searchCategories,
    result: searchCategoriesOpts
  } = useCategorySearch({
    variables: DEFAULT_INITIAL_SEARCH_DATA
  });

  const {
    data: assignedCollectionsData,
    loading: assignedCollectionsLoading
  } = useCollectionListQuery({
    displayLoader: true,
    variables: { first: 100 }
  });

  const {
    loadMore: loadMoreCollections,
    search: searchCollections,
    result: searchCollectionsOpts
  } = useCollectionSearch({
    variables: DEFAULT_INITIAL_SEARCH_DATA
  });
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

  const {
    data: assignedCustomersData,
    loading: assignedCustomersLoading
  } = useCustomerListQuery({
    displayLoader: true,
    variables: { first: 100 }
  });

  const {
    loadMore: loadMoreCustomers,
    result: searchCustomersOpts,
    search: searchCustomers
  } = useCustomerSearch({
    variables: DEFAULT_INITIAL_SEARCH_DATA
  });

  const canOpenBulkActionDialogCollection = maybe(
    () => collectionListElements.length > 0
  );

  const isUnassignCollectionsDialogOpen =
    params.action === "unassign-collection" &&
    canOpenBulkActionDialogCollection;

  const [count, setCount] = React.useState(1);
  const [bundleCount, setBundleCount] = React.useState(1);

  const [assignedCollectionList, setAssignedCollectionList] = useState<any>([])

  // let requirementsPickerInitValue;
  // if (maybe(() => voucher.minSpent.amount) > 0) {
  //   requirementsPickerInitValue = RequirementsPicker.ORDER;
  // } else if (maybe(() => voucher.minCheckoutItemsQuantity) > 0) {
  //   requirementsPickerInitValue = RequirementsPicker.ITEM;
  // } else {
  //   requirementsPickerInitValue = RequirementsPicker.NONE;
  // }
  const initialForm: VoucherDetailsPageFormData = {
    // applyOncePerCustomer: maybe(() => voucher.applyOncePerCustomer, false),
    // applyOncePerOrder: maybe(() => voucher.applyOncePerOrder, false),
    code: maybe(() => voucher?.links?.edges[0]?.node?.code, ""),
    isDefaultCoupon: maybe(() => voucher?.isDefault, false),
    ruleName: maybe(() => voucher?.name, ""),
    ruleDescription: maybe(() => voucher?.description, ""),
    // actionType: maybe(() => voucher.actionType, ""),
    actionJson: maybe(() => voucher.action, ""),
    conditionJson: maybe(() => voucher.condition, ""),
    usePerCustomer: maybe(() => voucher.usePerCustomer, ""),
    maxUsage: maybe(() => voucher.maxUsage, ""),

    isEnabled: maybe(() => voucher.isEnabled, false),
    // isEnabled: maybe(() => voucher.isEnabled, false),
    // freeProductQty: maybe(() => voucher.freeProductQty, 0),
    // freeProductSku: maybe(() => voucher.freeProductSku, ""),
    // freeProductIsMultiple: maybe(() => voucher.freeProductIsMultiple, false),
    // freeProductStepQuantity: maybe(() => voucher.freeProductStepQuantity, 1),
    // validSku: maybe(() => voucher.validSku, ""),
    // countOfItemsEnabled: maybe(() => voucher.countOfItemsEnabled, false),
    // minCount: maybe(() => voucher.minCount, 0),
    // maxCount: maybe(() => voucher.maxCount, 0),
    // checkoutTotalEnabled: maybe(() => voucher.checkoutTotalEnabled, false),
    // minAmount: maybe(() => voucher.minAmount, 0),
    // maxAmount: maybe(() => voucher.maxAmount, 0),
    // discountType: maybe(
    //   () => voucher.discountValueType,
    //   DiscountValueTypeEnum.FIXED
    // ),
    endDate: splitDateTime(maybe(() => voucher.endDate, "")).date,
    endTime: splitDateTime(maybe(() => voucher.endDate, "")).time,
    hasEndDate: maybe(() => !!voucher.endDate),
    // hasUsageLimit: maybe(() => !!voucher.usageLimit),
    // minCheckoutItemsQuantity: maybe(
    //   () => voucher.minCheckoutItemsQuantity.toString(),
    //   "0"
    // ),
    // minSpent: maybe(() => voucher.minSpent.amount.toString(), "0"),
    // requirementsPicker: requirementsPickerInitValue,
    startDate: splitDateTime(maybe(() => voucher.startDate, "")).date,
    startTime: splitDateTime(maybe(() => voucher.startDate, "")).time
    // type: maybe(() => voucher.type, VoucherTypeEnum.ENTIRE_ORDER),
    // usageLimit: maybe(() => voucher.usageLimit.toString(), "0"),
    // value: maybe(() => voucher.discountValue, 0)
  };

  // const [code, setCode] = useState("");
  const [checkedData, setCheckedData] = useState(false);

  const createVoucher = gql`
    mutation VoucherRuleLinkCreate($input: VoucherRuleLinkInput!) {
      voucherRuleLinkCreate(input: $input) {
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

  const [voucherCreate, { data }] = useMutation(createVoucher);

  if (
    data &&
    data.voucherRuleLinkCreate?.voucherErrors?.length === 0 &&
    !checkedData
  ) {
    notify({
      status: "success",
      text: intl.formatMessage({
        defaultMessage: "duplicate voucher created",
        id: "voucher_duplication_success"
      })
    });
    setCheckedData(true);
    const _ruleId = data.voucherRuleLinkCreate?.voucherRuleLink?.rule.id;
    if (_ruleId) {
      navigate(voucherUrl(_ruleId));
    }
  } else if (data && !checkedData) {
    notify({
      status: "error",
      text: intl.formatMessage({
        defaultMessage: "Something went wrong. Try again later!",
        id: "duplication_error"
      })
    });
    setCheckedData(true);
  }

  // console.log("duplicateData =", duplicateData);
  const conditionForSku =
    initialForm.conditionJson &&
    JSON.parse(initialForm.conditionJson).condition[0].condition.valid_on_skus;
  const conditionForBundle =
    initialForm.conditionJson &&
    JSON.parse(initialForm.conditionJson).condition[0].condition
      .valid_on_bundles;
  useEffect(() => {
    if (
      conditionForSku &&
      conditionForSku.length > 0 &&
      assignedProductsData?.products.pageInfo.hasNextPage &&
      assignedProductsData?.products.edges.length === count * 100
    ) {
      fetchMore({
        variables: {
          after: assignedProductsData.products.pageInfo.endCursor
        },
        updateQuery: (
          prevResult: any,
          { fetchMoreResult }: { fetchMoreResult?: any | undefined }
        ) => {
          const result = {
            products: {
              ...fetchMoreResult.products,
              edges: [
                ...prevResult.products.edges,
                ...fetchMoreResult.products.edges
              ]
            }
          };
          return result;
        }
      });
      setCount(prev => prev + 1);
    }
    if (
      conditionForBundle &&
      conditionForBundle.length > 0 &&
      assignedBundlesData?.products.pageInfo.hasNextPage &&
      assignedBundlesData?.products.edges.length === bundleCount * 100
    ) {
      fetchMoreBundle({
        variables: {
          after: assignedBundlesData.products.pageInfo.endCursor
        },
        updateQuery: (
          prevResult: any,
          { fetchMoreResult }: { fetchMoreResult?: any | undefined }
        ) => {
          const result = {
            products: {
              ...fetchMoreResult.products,
              edges: [
                ...prevResult.products.edges,
                ...fetchMoreResult.products.edges
              ]
            }
          };
          return result;
        }
      });
      setBundleCount(prev => prev + 1);
    }
  });

  const converDateAndTimeToIsoString = (date, time) => {
    // console.log("date format =", date);
    // console.log("time format =", time);
    const sd = date.split("-");
    const st = time.split(":");
    const d = new Date(+sd[0], +sd[1] - 1, +sd[2], +st[0], +st[1]);
    return d.toISOString();
  };
  // const notify = useNotifier();

  // const coupanObject = voucher?.links?.edges.map(item => item.node);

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

  return (
    <>
      <Form initial={initialForm} onSubmit={onSubmit}>
        {({ change, data, hasChanged, submit, set, triggerChange }) => {
          const code = data?.code + "-copy";
          const [voucherRuleCreate] = useVoucherDuplicate({
            onCompleted: (data: any) => {
              // console.log("code of detail page =", code);
              const errors = data?.voucherRuleCreate?.voucherErrors;
              if (code) {
                if (errors.length === 0) {
                  // console.log("it came here");
                  voucherCreate({
                    variables: {
                      input: {
                        rule: data.voucherRuleCreate.voucherRule.id,
                        code
                      }
                    }
                  });
                } else if (errors?.length) {
                  notify({
                    status: "error",
                    text: intl.formatMessage({
                      defaultMessage: "could not create duplicate.",
                      description: "duplicate error",
                      id: "duplicate_error"
                    })
                  });
                }
              } else {
                if (errors.length === 0) {
                  notify({
                    status: "success",
                    text: intl.formatMessage({
                      defaultMessage: "Duplicate created!",
                      description: "duplicate create",
                      id: "duplicate_seccess"
                    })
                  });
                } else {
                  notify({
                    status: "error",
                    text: intl.formatMessage({
                      defaultMessage: "Invalid or Duplicate coupon code",
                      description: "duplicate error",
                      id: "duplicate_error"
                    })
                  });
                }
              }
            }
          });

          // console.log("data =", data);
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
            () => conditionData?.values[0]?.validOnBundle,
            []
          );

          const assignedBundleArray =
            assignedBundleSku ? Object.keys(assignedBundleSku) : [];

          const filteredBundles = assignedBundleArray.map(sku => ({ sku: sku, minQuantity: assignedBundleSku?.[sku] }))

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
            () => conditionData?.values[0]?.validOnEmail,
            []
          );
          // const filteredCustomer = assignedCustomersData?.customers?.edges?.filter(
          //   customer =>
          //     assignedEmail &&
          //     assignedEmail?.findIndex(
          //       email => email === customer?.node?.email
          //     ) >= 0
          // );
          const handleVoucherDuplicate = () => {
            voucherRuleCreate({
              variables: {
                input: {
                  action: data?.actionJson,
                  condition: data?.conditionJson,
                  description: data?.ruleDescription,
                  isDefault: data?.isDefaultCoupon,
                  isEnabled: data?.isEnabled,
                  maxUsage: data?.maxUsage,
                  name: data?.ruleName + "-copy",
                  slug: data?.ruleName + "-copy",
                  usePerCustomer: data?.usePerCustomer,
                  startDate: converDateAndTimeToIsoString(
                    data?.startDate,
                    data?.startTime
                  ),
                  endDate: data?.hasEndDate
                    ? converDateAndTimeToIsoString(data?.endDate, data?.endTime)
                    : null
                }
              }
            });
          };

          // console.log("startdate =", data?.startDate);

          return (
            <Container>
              <AppHeader onBack={onBack}>
                {intl.formatMessage(sectionNames.vouchers)}
              </AppHeader>
              <PageHeader title={maybe(() => voucher?.name)}>
                <Button
                  color="primary"
                  variant="contained"
                  data-test="duplicate-voucher"
                  onClick={handleVoucherDuplicate}
                  // style={{ marginLeft: "0.5rem" }}
                  disabled={disabled}
                >
                  <FormattedMessage
                    defaultMessage="DUPLICATE VOUCHER"
                    description="button"
                    id="duplicate_voucher"
                  />
                </Button>
              </PageHeader>
              <Grid>
                <div>
                  <VoucherInfo
                    hideValidOnBundle
                    params={params}
                    data={data}
                    disabled={disabled}
                    errors={errors}
                    onChange={change}
                    variant="update"
                    set={set}
                    voucher={voucher}
                    triggerChange={triggerChange}
                    isChecked={isChecked}
                    selected={selected}
                    toggle={toggle}
                    toggleAll={toggleAll}
                    isSelectedCollection={isSelectedCollection}
                    collectionListElements={collectionListElements.length}
                    collectionToggle={collectionToggle}
                    collectionToggleAll={collectionToggleAll}
                    onCollectionAssign={() => openModal("assign-collection")}
                    onCollectionUnassign={(id: string[]) => {
                      removeCollectionById(data, set, triggerChange, id);
                      if (isSelectedCollection(id)) {
                        collectionToggle(id);
                      }
                    }}
                    isSelectedCategory={isSelectedCategory}
                    categoryListElements={categoryListElements.length}
                    categoryToggle={categoryToggle}
                    categoryToggleAll={categoryToggleAll}
                    onCategoryAssign={() => openModal("assign-category")}
                    onCategoryUnassign={(id: string[]) => {
                      removeCategoryById(data, set, triggerChange, id);
                      if (isSelectedCategory(id)) {
                        categoryToggle(id);
                      }
                    }}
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
                    assignedCategoriesData={assignedCategoriesData}
                    assignedCategoriesLoading={assignedCategoriesLoading}
                    // pagination related props
                    // hasNext={
                    //   assignedProductsData?.products?.pageInfo.hasNextPage
                    // }
                    // handlePagination={handlePagination}
                    refetch={refetch}
                    onProductAssign={onProductAssign}
                    onProductUnassign={(id, sku: string[]) => {
                      removeSkuBySku(data, set, triggerChange, sku);
                      if (isChecked(id)) {
                        toggle(id);
                      }
                      onProductUnassign(id);
                    }}
                    productListToolbar={productListToolbar}
                    assignedProductsData={assignedProductsData}
                    assignedProductsLoading={assignedProductsLoading}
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
                    assignedCollectionsData={assignedCollectionsData}
                    assignedCollectionsLoading={assignedCollectionsLoading}
                    customerListToolbar={
                      <Button
                        color="primary"
                        onClick={() =>
                          openModal("unassign-customer", {
                            ids: customerListElements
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
                  <CardSpacer />
                  {/* 
              <CardSpacer />
                <VoucherValue
                  data={data}
                  disabled={disabled}
                  defaultCurrency={defaultCurrency}
                  errors={errors}
                  onChange={change}
                  variant="update"
                /> */}
                  {/* <CardSpacer /> */}
                  {/* // <CountryList
                //   countries={maybe(() => voucher.countries)}
                //   disabled={disabled}
                //   emptyText={intl.formatMessage({
                //     defaultMessage: "Voucher applies to all countries"
                //   })}
                //   title={
                //     <>
                //       {intl.formatMessage({
                //         defaultMessage: "Countries",
                //         description: "voucher country range"
                //       })}
                //       <Typography variant="caption">
                //         <FormattedMessage defaultMessage="Voucher is limited to these countries" />
                //       </Typography>
                //     </>
                //   }
                //   onCountryAssign={onCountryAssign}
                //   onCountryUnassign={onCountryUnassign}
                // /> */}
                  {/* <CardSpacer />
              <VoucherRequirements
                data={data}
                disabled={disabled}
                defaultCurrency={defaultCurrency}
                errors={errors}
                onChange={change}
              /> */}
                  {/* <CardSpacer /> */}
                  {/* <VoucherLimits
                data={data}
                disabled={disabled}
                defaultCurrency={defaultCurrency}
                errors={errors}
                onChange={change}
              />
              <CardSpacer /> */}

                  <DiscountDates
                    data={data}
                    disabled={disabled}
                    defaultCurrency={defaultCurrency}
                    errors={errors}
                    onChange={change}
                  />
                </div>
                {/* <div>
              <VoucherSummary
                defaultCurrency={defaultCurrency}
                voucher={voucher}
              />
            </div> */}
              </Grid>
              <SaveButtonBar
                disabled={disabled || !hasChanged}
                onCancel={onBack}
                onDelete={onRemove}
                onSave={submit}
                state={saveButtonBarState}
              />

              {isAssignProductOpen &&
                assignDialogRef.current &&
                ReactDOM.createPortal(
                  <AssignProductDialog
                    confirmButtonState={assignConfirmStatus}
                    hasMore={hasMoreProductSearch}
                    open={isAssignProductOpen}
                    onFetch={searchProducts}
                    onFetchMore={loadMoreProducts}
                    loading={isSearchLoading}
                    onClose={closeModal}
                    onSubmit={products => {
                      const productArrayOfSkus: string[][] = products.map(
                        product =>
                          product.variants?.map(variant => variant?.sku)
                      );
                      const productSkus: string[] = productArrayOfSkus.flat();
                      const updatedConditionData = updateConditionField(data, {
                        fieldName: "valid_on_skus",
                        updateType: "ASSIGNED_PRODUCTS",
                        updatedValue: productSkus
                      });
                      set(updatedConditionData);
                      triggerChange();

                      assignSubmitToCatalogHandler(products);
                      closeModal();
                    }}
                    products={searchedProducts}
                    selectedItems={maybe(
                      () => filtered?.map(item => item.node),
                      []
                    )}
                  />,
                  assignDialogRef.current
                )}

              {isUnassignProductsDialogOpen &&
                unassignDialogRef.current &&
                ReactDOM.createPortal(
                  <ActionDialog
                    open={isUnassignProductsDialogOpen}
                    title={intl.formatMessage({
                      defaultMessage: "Unassign Products From Voucher",
                      description: "dialog header"
                    })}
                    confirmButtonState={unAssignConfirmStatus}
                    onClose={closeModal}
                    onConfirm={() => {
                      try {
                        const checkedProductsEdges = assignedProductsData?.products?.edges?.filter(
                          product => isChecked(product.node.id)
                        );
                        // params.ids?.findIndex(id => id === product.node.id) >= 0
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
                      handleProductsUnassign(params.ids);
                      closeModal();
                    }}
                  >
                    {canOpenBulkActionDialog && (
                      <DialogContentText>
                        <FormattedMessage
                          defaultMessage="{counter,plural,one{Are you sure you want to unassign this product?} other{Are you sure you want to unassign {displayQuantity} products?}}"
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
                  </ActionDialog>,
                  assignDialogRef.current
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
                    });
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
                  });
                  set(updatedConditionData);
                  triggerChange();

                  closeModal();
                }}
                categories={maybe(
                  () =>
                    searchCategoriesOpts.data.search.edges.map(
                      edge => edge.node
                    )
                  // .filter(suggestedCategory => suggestedCategory.id)
                )}
                selectedItems={maybe(
                  () => filteredCategory?.map(item => item.node),
                  []
                )}
              />

              <ActionDialog
                open={params.action === "unassign-category"}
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
                {categoryListElements.length > 0 && (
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

              <AssignVoucherCustomerDialog
                confirmButtonState="default"
                hasMore={searchCustomersOpts.data?.search.pageInfo.hasNextPage}
                open={params.action === "assign-customer"}
                onFetch={searchCustomers}
                onFetchMore={loadMoreCustomers}
                loading={searchCustomersOpts.loading}
                onClose={closeModal}
                onSubmit={customers => {
                  // const customerArrayOfEmails: string[][] = customers.map(
                  //   customer => customer.email
                  // );
                  // const customerEmails: string[] = customerArrayOfEmails.flat();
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
                    const checkedCustomers =
                      assignedEmail &&
                      assignedEmail.filter(email => isSelectedCustomer(email));
                    // const checkedCustomers = checkedCustomersEdges.map(
                    //   edge => edge.node
                    // );
                    clearCheckedCustomers(
                      data,
                      set,
                      triggerChange,
                      checkedCustomers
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
                hasMore={hasMoreProductSearch}
                open={params.action === "assign-bundle"}
                onFetch={searchProducts}
                onFetchMore={loadMoreProducts}
                loading={isSearchLoading}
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
                  });
                  set(updatedConditionData);
                  triggerChange();

                  closeModal();
                }}
                products={searchedProducts}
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
    </>
  );
};
VoucherDetailsPage.displayName = "VoucherDetailsPage";

export default VoucherDetailsPage;
