import { Checkbox, FormControlLabel, FormGroup } from "@material-ui/core";
import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import TextField from "@material-ui/core/TextField";
import CardTitle from "@saleor/components/CardTitle";
import ControlledCheckbox from "@saleor/components/ControlledCheckbox";
import FormSpacer from "@saleor/components/FormSpacer";
import {
  AssignedProductsList as TAssignedProductsList,
  AssignedProductsList_products_edges_node
} from "@saleor/discounts/types/AssignedProductsList";
import { VoucherUrlQueryParams } from "@saleor/discounts/urls";
import { DiscountErrorFragment } from "@saleor/fragments/types/DiscountErrorFragment";
import useNavigator from "@saleor/hooks/useNavigator";
import { productUrl } from "@saleor/products/urls";
import { ListActions, ListProps } from "@saleor/types";
// import { commonMessages } from "@saleor/intl";
import { getFormErrors } from "@saleor/utils/errors";
import getDiscountErrorMessage from "@saleor/utils/errors/discounts";
import { ApolloQueryResult } from "apollo-client";
import React, { useEffect, useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { categoryUrl } from "../../../categories/urls";

import { collectionUrl } from "../../../collections/urls";
import { customerUrl } from "../../../customers/urls";
import { generateCode, maybe } from "../../../misc";
import {
  VoucherDetailsVariables,
  VoucherRuleDetails
} from "../../types/VoucherDetails";
import AddCoupon from "../AddCoupon";
import { VoucherDetailsPageFormData } from "../VoucherDetailsPage";
import { updateConditionField } from "../VoucherInfo/conditionUpdateHandler";
import { ActionJSONHelper } from "./ActionJSONHelper";
import AssignedBundleProductsList from "./AssignedBundleProductsList";
import AssignedCategoriesList from "./AssignedCategoriesList";
import AssignedCollectionsList from "./AssignedCollectionsList";
import AssignedCustomersList from "./AssignedCustomersList";
import AssignedProductsList from "./AssignedProductsList";
import { ConditionJSON } from "./ConditionJson";
import { useConditionJson } from "./useConditionJson";
interface VoucherInfoProps
  extends Pick<
    ListProps,
    Exclude<
      keyof ListProps,
      "onPreviousPage" | "onNextPage" | "pageInfo" | "onRowClick"
    >
  >,
  Pick<ListActions, Exclude<keyof ListActions, "toolbar">> {
  data: VoucherDetailsPageFormData;
  errors: DiscountErrorFragment[];
  disabled: boolean;
  variant: "create" | "update";
  refetch: (
    variables?: VoucherDetailsVariables
  ) => Promise<ApolloQueryResult<VoucherRuleDetails>>;
  onChange: (event: any) => void;
  // hasNext: boolean;
  set: (data: VoucherDetailsPageFormData) => void;
  triggerChange: () => void;
  onProductAssign: () => void;
  onCategoryAssign: () => void;
  onCollectionAssign: () => void;
  onProductUnassign: (id: string, sku: string[]) => void;
  onCollectionClick: (id: string) => () => void;
  onCollectionUnassign: (id: string[]) => void;
  onCategoryUnassign: (id: string[]) => void;
  productListToolbar: React.ReactNode;
  collectionListToolbar: React.ReactNode;
  categoryListToolbar: React.ReactNode;
  assignedProductsData: TAssignedProductsList;
  assignedCollectionsData: any;
  assignedCategoriesData: any;
  assignedCollectionsLoading: boolean;
  assignedCategoriesLoading: boolean;
  assignedProductsLoading: boolean;
  params: VoucherUrlQueryParams;
  assignedCustomersData: any;
  assignedCustomersLoading: Boolean;
  customerListToolbar: React.ReactNode;
  onCustomerAssign: () => void;
  onCustomerUnassign: (email: string) => void;
  // handlePagination?: (cursor: string) => void;
  assignedBundlesData: any;
  assignedBundlesLoading: boolean;
  onBundleAssign: () => void;
  onBundleUnassign: (sku: string) => void;
  bundleListToolbar: React.ReactNode;
  showValidOnCategory: boolean;
  hideValidOnBundle: boolean;
  assignedCollectionList: any;
}

const VoucherInfo = ({
  // params,
  data,
  disabled,
  errors,
  variant,
  onChange,
  refetch,
  set,
  triggerChange,
  isChecked,
  selected,
  toggle,
  toggleAll,
  isSelectedCollection,
  isSelectedCategory,
  collectionListElements,
  categoryListElements,
  collectionToggle,
  categoryToggle,
  collectionToggleAll,
  categoryToggleAll,
  // hasNext,
  // handlePagination,
  voucher,
  onProductAssign,
  onCategoryAssign,
  onProductUnassign,
  onCollectionUnassign,
  onCategoryUnassign,
  productListToolbar,
  collectionListToolbar,
  categoryListToolbar,
  assignedProductsData,
  assignedCollectionsData,
  assignedCategoriesData,
  assignedCollectionsLoading,
  assignedCategoriesLoading,
  assignedProductsLoading,
  onCollectionAssign,
  assignedCustomersData,
  assignedCustomersLoading,
  customerListElements,
  isSelectedCustomer,
  customerToggle,
  customerToggleAll,
  customerListToolbar,
  onCustomerAssign,
  onCustomerUnassign,
  isSelectedBundle,
  assignedBundlesData,
  assignedBundlesLoading,
  bundleListElements,
  bundleToggle,
  bundleToggleAll,
  onBundleAssign,
  onBundleUnassign,
  bundleListToolbar,
  showValidOnCategory,
  hideValidOnBundle,
  assignedCollectionList
}: VoucherInfoProps) => {
  const intl = useIntl();
  const navigate = useNavigator();
  const [assignedProducts, setAssignedProducts] = useState<
    AssignedProductsList_products_edges_node[]
  >([]);
  const [assignedCategories, setAssignedCategories] = useState([]);
  const [assignedCustomers, setAssignedCustomers] = useState<any>([]);
  const [assignedBundles, setAssignedBundles] = useState<any>([]);
  const [allProduct, setAllProduct] = useState<boolean>(false);
  const [allCollection, setAllCollection] = useState<boolean>(false);
  // const [allCategory, setAllCaregory] = useState<boolean>(false);

  const [conditionData] = useConditionJson(data.conditionJson);
  const assignedSku = maybe(() => conditionData?.values[0].validOnSku, []);
  const assignedBundle: any = maybe(
    () => conditionData?.values[0].validOnBundle,
    []
  );
  const assignedBundleArray = assignedBundle && Object.keys(assignedBundle);
  const assignedCatarray = maybe(
    () => conditionData?.values[0].validOnCategoryIds,
    []
  );
  const assignedEmail = maybe(() => conditionData?.values[0].validOnEmail, []);

  const toggleChangeProduct = e => {
    setAllProduct(e.target.checked);
    try {
      const conditionJson = maybe(() => JSON.parse(data?.conditionJson), {});
      const updatedConditionJson = conditionJson;
      let conditionObject = JSON.parse(
        JSON.stringify(updatedConditionJson?.condition[0].condition)
      );
      if (
        allProduct &&
        updatedConditionJson?.condition[0]?.condition?.valid_on_skus?.length ===
        0
      ) {
        conditionObject = Object.keys(conditionObject)
          .filter(key => key !== "valid_on_skus")
          .reduce((obj, key) => {
            obj[key] = conditionObject[key];
            return obj;
          }, {});
        updatedConditionJson.condition[0].condition = conditionObject;
      } else {
        updatedConditionJson.condition[0].condition.valid_on_skus = [];
      }
      set({
        ...data,
        conditionJson: JSON.stringify(updatedConditionJson)
      });
      triggerChange();
    } catch (error) {
      console.error("valid on all products::", error);
    }
  };

  const toggleChangeCollection = e => {
    setAllCollection(e.target.checked);
    try {
      const conditionJson = maybe(() => JSON.parse(data?.conditionJson), {});
      const updatedConditionJson = conditionJson;
      let conditionObject = JSON.parse(
        JSON.stringify(updatedConditionJson?.condition[0].condition)
      );
      if (
        allCollection &&
        updatedConditionJson?.condition[0]?.condition?.valid_on_collections
          ?.length === 0
      ) {
        conditionObject = Object.keys(conditionObject)
          .filter(key => key !== "valid_on_collections")
          .reduce((obj, key) => {
            obj[key] = conditionObject[key];
            return obj;
          }, {});
        updatedConditionJson.condition[0].condition = conditionObject;
      } else {
        updatedConditionJson.condition[0].condition.valid_on_collections = [];
      }
      set({
        ...data,
        conditionJson: JSON.stringify(updatedConditionJson)
      });
      triggerChange();
    } catch (error) {
      console.error("valid on all collections::", error);
    }
  };

  const assignedCat = assignedCatarray?.map(item => {
    let x = "Category:" + item;
    x = btoa(x);
    return x;
  });

  useEffect(() => {
    const filteredProduct = assignedProductsData?.products?.edges?.filter(
      product =>
        assignedSku &&
        assignedSku?.findIndex(
          sku => sku === product?.node?.variants?.[0]?.sku
        ) >= 0
    );
    setAssignedProducts(filteredProduct?.map(item => item.node));

    const filteredBundle = assignedBundleArray?.map(sku => {
      return { sku: sku, qty: assignedBundle[sku] }
    })

    setAssignedBundles(filteredBundle);

    const filteredCategory = assignedCategoriesData?.categories?.edges?.filter(
      category =>
        assignedCat &&
        assignedCat?.findIndex(id => id === category?.node?.id) >= 0
    );
    setAssignedCategories(filteredCategory?.map(item => item.node));

    setAssignedCustomers(assignedEmail);
  }, [
    JSON.stringify(assignedSku),
    assignedProductsData,
    assignedCollectionsData,
    JSON.stringify(assignedCat),
    assignedCategoriesData,
    JSON.stringify(assignedEmail),
    assignedCustomersData,
    JSON.stringify(assignedBundle)
  ]);

  useEffect(() => {
    const conditionJson = maybe(() => JSON.parse(data?.conditionJson), {});
    const updatedConditionJson = conditionJson;
    if (updatedConditionJson?.condition) {
      const validOnSkus = updatedConditionJson?.condition[0]?.condition?.valid_on_skus
      const validOnCollection = updatedConditionJson?.condition[0]?.condition?.valid_on_collections
      if (validOnSkus && validOnSkus?.length === 0) {
        setAllProduct(true);
      } else {
        setAllProduct(false);
      }
      if (validOnCollection && validOnCollection?.length === 0) {
        setAllCollection(true);
      } else {
        setAllCollection(false);
      }
    }
  }, [data?.conditionJson]);

  useEffect(() => {
    if (allCollection && assignedProducts?.length) {
      const conditionJson = maybe(() => JSON.parse(data?.conditionJson), {});
      const updatedConditionJson = conditionJson;
      let conditionObject = JSON.parse(
        JSON.stringify(updatedConditionJson?.condition[0].condition)
      );
      if (conditionObject.valid_on_collections) {
        delete conditionObject.valid_on_collections
      }
      updatedConditionJson.condition[0].condition = conditionObject;
      set({
        ...data,
        conditionJson: JSON.stringify(updatedConditionJson)
      });
      // }
      setAllCollection(false)
    }
  }, [assignedProducts])


  const formerrors = getFormErrors(
    [
      "ruleName",
      "code",
      "actionJson",
      "conditionJson",
      "usePerCustomer",
      "maxUsage"
    ],
    errors
  );

  const onGenerateCode = () =>
    onChange({
      target: {
        name: "code",
        value: generateCode(10)
      }
    });

  return (
    <Card>
      <CardTitle
        title={"Fill details"}
        toolbar={
          variant === "create" && (
            <Button color="primary" onClick={onGenerateCode}>
              <FormattedMessage
                defaultMessage="Generate Code"
                description="voucher code, button"
                id="voucher code btn"
              />
            </Button>
          )
        }
      />
      <CardContent>
        <TextField
          disabled={data.isDefaultCoupon}
          error={!!formerrors.code}
          fullWidth
          helperText={getDiscountErrorMessage(formerrors.code, intl)}
          name={"code" as keyof VoucherDetailsPageFormData}
          label={intl.formatMessage({
            defaultMessage: "Coupon Code*",
            id: "Coupon_Code"
          })}
          value={data.code}
          onChange={onChange}
        />
        <ControlledCheckbox
          checked={data.isDefaultCoupon}
          label={intl.formatMessage({
            defaultMessage: "Without coupon",
            description: "is default coupon rule",
            id: "Without_coupon"
          })}
          name={"isDefaultCoupon" as keyof VoucherDetailsPageFormData}
          onChange={onChange}
        />
        <TextField
          error={!!formerrors.ruleName}
          fullWidth
          style={{ marginTop: "8px" }}
          helperText={getDiscountErrorMessage(formerrors.ruleName, intl)}
          name={"ruleName" as keyof VoucherDetailsPageFormData}
          label={intl.formatMessage({
            defaultMessage: "Rule name*",
            id: "Rule_name"
          })}
          value={data.ruleName}
          onChange={onChange}
        />
        <TextField
          error={!!formerrors.ruleName}
          fullWidth
          style={{ marginTop: "8px" }}
          helperText={getDiscountErrorMessage(formerrors.ruleName, intl)}
          name={"ruleDescription" as keyof VoucherDetailsPageFormData}
          label={intl.formatMessage({
            defaultMessage: "Rule description",
            id: "Rule Description"
          })}
          value={data.ruleDescription}
          onChange={onChange}
        />

        <FormSpacer />
        <FormGroup>
          <TextField
            error={!!formerrors.actionJson}
            fullWidth
            style={{ marginTop: "8px" }}
            multiline
            helperText={getDiscountErrorMessage(formerrors.actionJson, intl)}
            name={"actionJson" as keyof VoucherDetailsPageFormData}
            label={intl.formatMessage({
              defaultMessage: "Action*",
              id: "Action"
            })}
            value={data.actionJson}
            onChange={onChange}
          />
          <ActionJSONHelper
            formData={data}
            updateFormHandler={updatedData => {
              set(updatedData);
              triggerChange();
            }}
            allProducts={assignedProductsData}
            allCollections={assignedCollectionsData}
          />
        </FormGroup>
        <FormSpacer />

        <FormGroup>
          <TextField
            error={!!formerrors.conditionJson}
            fullWidth
            style={{ marginTop: "8px" }}
            multiline
            helperText={getDiscountErrorMessage(formerrors.conditionJson, intl)}
            name={"conditionJson" as keyof VoucherDetailsPageFormData}
            label={intl.formatMessage({
              defaultMessage: "Condition*",
              id: "condition"
            })}
            value={data.conditionJson}
            onChange={onChange}
          />
          <FormSpacer />
          <ConditionJSON
            formData={data}
            updateFormHandler={updatedData => {
              set(updatedData);
              triggerChange();
            }}
          />
          <FormSpacer />
          <FormControlLabel
            control={
              <Checkbox
                disabled={allCollection}
                checked={allProduct}
                onChange={toggleChangeProduct}
              />
            }
            label="Valid On All Products"
          />
          {!allProduct && <FormSpacer />}

          {!allProduct && (
            <AssignedProductsList
              products={assignedProducts}
              disabled={assignedProductsLoading}
              // pageInfo={pageInfo}
              // onNextPage={onNextPage}
              // onPreviousPage={onPreviousPage}
              onRowClick={id => () => navigate(productUrl(id))}
              selected={selected}
              isChecked={isChecked}
              toggle={toggle}
              toggleAll={toggleAll}
              toolbar={productListToolbar}
              sectionName="Valid on Products"
              assignClickHandler={onProductAssign}
              unassignClickHandler={onProductUnassign}
              betterTogetherFlag={false}
            />
          )}


          {!hideValidOnBundle ? <>
            <FormSpacer />

            <AssignedBundleProductsList
              bundles={assignedBundles}
              assignedBundle={assignedBundle}
              disabled={assignedBundlesLoading}
              // pageInfo={pageInfo}
              // onNextPage={onNextPage}
              // onPreviousPage={onPreviousPage}
              onRowClick={id => () => navigate(productUrl(id))}
              bundleListElements={bundleListElements}
              isSelectedBundle={isSelectedBundle}
              bundleToggle={bundleToggle}
              bundleToggleAll={bundleToggleAll}
              toolbar={bundleListToolbar}
              sectionName="Valid on Bundles"
              assignClickHandler={onBundleAssign}
              unassignClickHandler={onBundleUnassign}
            />

          </> : <></>}



          <FormSpacer />

          <FormControlLabel
            control={
              <Checkbox
                // disabled={allProduct}
                checked={allCollection}
                onChange={toggleChangeCollection}
              />
            }
            label="Valid On All Collections"
            disabled={(assignedProducts && assignedProducts.length > 0) || allProduct}
          />

          {!allCollection && <FormSpacer />}

          {!allCollection && (
            <AssignedCollectionsList
              collections={assignedCollectionList}
              disabled={assignedCollectionsLoading}
              // pageInfo={pageInfo}
              // onNextPage={onNextPage}
              // onPreviousPage={onPreviousPage}
              onRowClick={id => () => navigate(collectionUrl(id))}
              collectionListElements={collectionListElements}
              isSelectedCollection={isSelectedCollection}
              collectionToggle={collectionToggle}
              collectionToggleAll={collectionToggleAll}
              toolbar={collectionListToolbar}
              sectionName="Valid on Collections"
              assignClickHandler={onCollectionAssign}
              unassignClickHandler={onCollectionUnassign}
            />
          )}

          <FormSpacer />

          {showValidOnCategory && (
            <AssignedCategoriesList
              categories={assignedCategories}
              disabled={assignedCategoriesLoading}
              // pageInfo={pageInfo}
              // onNextPage={onNextPage}
              // onPreviousPage={onPreviousPage}
              onRowClick={id => () => navigate(categoryUrl(id))}
              categoryListElements={categoryListElements}
              isSelectedCategory={isSelectedCategory}
              categoryToggle={categoryToggle}
              categoryToggleAll={categoryToggleAll}
              toolbar={categoryListToolbar}
              sectionName="Valid on Categories"
              assignClickHandler={onCategoryAssign}
              unassignClickHandler={onCategoryUnassign}
            />
          )}

          <FormSpacer />

          <AssignedCustomersList
            customers={assignedCustomers}
            disabled={assignedCustomersLoading}
            // pageInfo={pageInfo}
            // onNextPage={onNextPage}
            // onPreviousPage={onPreviousPage}
            onRowClick={id => () => navigate(customerUrl(id))}
            customerListElements={customerListElements}
            isSelectedCustomer={isSelectedCustomer}
            customerToggle={customerToggle}
            customerToggleAll={customerToggleAll}
            toolbar={customerListToolbar}
            sectionName="Valid on Customers"
            assignClickHandler={onCustomerAssign}
            unassignClickHandler={onCustomerUnassign}
          />

          <FormSpacer />

          <div>
            {/* <button
              onClick={e =>
                handlePagination(e, "prev", productPageInfo.startCursor)
              }
            >
              Prev
            </button> */}
            {/* {hasNext && (
              <button onClick={handleVoucherLoad()}>Load More</button>
            )} */}
          </div>
          <FormSpacer />
        </FormGroup>

        <TextField
          error={!!formerrors.usePerCustomer}
          fullWidth
          inputMode="numeric"
          style={{ marginTop: "8px" }}
          helperText={getDiscountErrorMessage(formerrors.usePerCustomer, intl)}
          name={"usePerCustomer" as keyof VoucherDetailsPageFormData}
          label={intl.formatMessage({
            defaultMessage: "Use per customer",
            id: "Use_per_customer"
          })}
          value={data.usePerCustomer}
          onChange={onChange}
        />
        <TextField
          error={!!formerrors.maxUsage}
          fullWidth
          inputMode="numeric"
          style={{ marginTop: "8px" }}
          helperText={getDiscountErrorMessage(formerrors.maxUsage, intl)}
          name={"maxUsage" as keyof VoucherDetailsPageFormData}
          label={intl.formatMessage({
            defaultMessage: "Max Usage",
            id: "Max_Usage"
          })}
          value={data.maxUsage}
          onChange={onChange}
        />
        <ControlledCheckbox
          checked={data.isEnabled}
          label={intl.formatMessage({
            defaultMessage: "Active",
            description: "Active/inactive checkbox",
            id: "Active/inactive_checkbox"
          })}
          name={"isEnabled" as keyof VoucherDetailsPageFormData}
          onChange={onChange}
        />
      </CardContent>
      <AddCoupon voucher={voucher} refetch={refetch} />
    </Card>
  );
};
export default VoucherInfo;

// function getCustomPagination(items) {

//   const pageInfo = {
//     endCursor: "",
//     hasNextPage: false,
//     hasPreviousPage: false,
//     startCursor: "",
//     __typename: "PageInfo"
//   };
// }
