import {
  Button,
  IconButton,
  MenuList,
  MenuItem,
  Paper,
  Tooltip
} from "@material-ui/core";
// import { useProductDetails } from "../../queries";
import { makeStyles } from "@material-ui/core/styles";
import FileCopyIcon from "@material-ui/icons/FileCopy";
import SearchIcon from "@material-ui/icons/Search";
import VisibilityIcon from "@material-ui/icons/Visibility";
import AppHeader from "@saleor/components/AppHeader";
import AvailabilityCard from "@saleor/components/AvailabilityCard";
import CardSpacer from "@saleor/components/CardSpacer";
import { ConfirmButtonTransitionState } from "@saleor/components/ConfirmButton";
import Container from "@saleor/components/Container";
import Grid from "@saleor/components/Grid";
import Metadata from "@saleor/components/Metadata/Metadata";
import PageHeader from "@saleor/components/PageHeader";
import SaveButtonBar from "@saleor/components/SaveButtonBar";
import SeoForm from "@saleor/components/SeoForm";
import Skeleton from "@saleor/components/Skeleton";
import { AssignedProductsList as AssignedBetterProductsList } from "@saleor/discounts/components/VoucherInfo/AssignedProductsList";
import { ProductErrorWithAttributesFragment } from "@saleor/fragments/types/ProductErrorWithAttributesFragment";
import { TaxTypeFragment } from "@saleor/fragments/types/TaxTypeFragment";
import { WarehouseFragment } from "@saleor/fragments/types/WarehouseFragment";
import useDateLocalize from "@saleor/hooks/useDateLocalize";
import { SubmitPromise } from "@saleor/hooks/useForm";
import useNavigator from "@saleor/hooks/useNavigator";
import useStateFromProps from "@saleor/hooks/useStateFromProps";
import { sectionNames } from "@saleor/intl";
import { maybe } from "@saleor/misc";
import { productUrl } from "@saleor/products/urls";
import { SearchCategories_search_edges_node } from "@saleor/searches/types/SearchCategories";
import { SearchCollections_search_edges_node } from "@saleor/searches/types/SearchCollections";
import { FetchMoreProps, ListActions, ReorderAction } from "@saleor/types";
import { convertFromRaw, RawDraftContentState } from "draft-js";
import React, { useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";

import Tags from "../../../components/Tags";
import { usePluginDetailQuery } from "../../../plugins/queries";
import {
  ProductDetails_product,
  ProductDetails_product_images,
  ProductDetails_product_variants
} from "../../types/ProductDetails";
import { getChoices, ProductUpdatePageFormData } from "../../utils/data";
import { slugify } from "../../utils/handlers";
import ProductAttributes, { ProductAttributeInput } from "../ProductAttributes";
import ProductDetailsForm from "../ProductDetailsForm";
import ProductImages from "../ProductImages";
import ProductOrganization from "../ProductOrganization";
import ProductPricing from "../ProductPricing";
import ProductReviews from "../ProductReviews";
import ProductShipping from "../ProductShipping/ProductShipping";
import ProductStocks, { ProductStockInput } from "../ProductStocks";
import ProductTaxes from "../ProductTaxes";
import ProductVariants from "../ProductVariants";
import ProductUpdateForm from "./form";
import gql from "graphql-tag";
import { useApolloClient } from "react-apollo";
import AssignedProductsList from "../AssignedProductsList";

const useStyles = makeStyles(
  theme => ({
    rootHeader: {
      display: "flex",
      justifyContent: "flex-end",
      alignItems: "center"
    },
    searchContainer: {
      position: "relative"
    },
    SearchBar: {
      marginRight: "1.5rem",
      position: "relative"
    },
    icon: {
      "& path": {
        color: theme.palette.primary.main
      },
      "&:not(:hover)": {
        backgroundColor: theme.palette.background.paper
      },
      border: `1px solid ${theme.palette.divider}`,
      height: 40,
      marginRight: theme.spacing(2),
      padding: 6,
      width: 40
    },
    searchInput: {
      padding: "7px 40px 7px 7px",
      marginTop: "2px",
      outline: "none",
      borderRadius: "5px",
      fontSize: "17px",
      border: "1px solid #3d3d3d5c",
      width: 330
    },
    searchIcon: {
      position: "absolute",
      top: "54%",
      right: "0.5rem",
      transform: "translateY(-50%)"
    },
    paper: {
      maxHeight: 200,
      position: "absolute",
      top: "100%",
      overflow: "auto",
      width: 330,
      zIndex: 2
    }
  }),
  { name: "ProductUpdatePage" }
);

export interface ProductUpdatePageProps extends ListActions {
  id: string;
  defaultWeightUnit: string;
  errors: ProductErrorWithAttributesFragment[];
  placeholderImage: string;
  collections: SearchCollections_search_edges_node[];
  categories: SearchCategories_search_edges_node[];
  disabled: boolean;
  fetchMoreCategories: FetchMoreProps;
  fetchMoreCollections: FetchMoreProps;
  variants: ProductDetails_product_variants[];
  images: ProductDetails_product_images[];
  product: ProductDetails_product;
  // setProduct: ProductDetails_product;
  slug: string;
  header: string;
  saveButtonBarState: ConfirmButtonTransitionState;
  warehouses: WarehouseFragment[];
  taxTypes: TaxTypeFragment[];
  selectedRelatedProd?: any;
  selectedBetterTogetherProd?: any;
  openModalControl?: any;
  isSelectedRelatedProd: any;
  isSelectedBetterTogetherProd: any;
  selectedListElements: any;
  selectedBetterTogetherListElements: any;
  relatedProdToggle: any;
  relatedProdToggleAll: any;
  betterTogetherProdToggle: any;
  betterTogetherProdToggleAll: any;
  isChecked: any;
  selected: any;
  toggle: any;
  toggleAll: any;
  toolbar: any;
  refetchProduct: () => void;
  reviewsData: any;
  unAssignRelatedProduct: (prodId: string) => void;
  unAssignBetterTogetherProduct: (prodId: string) => void;
  fetchCategories: (query: string) => void;
  fetchCollections: (query: string) => void;
  onVariantsAdd: () => void;
  onVariantShow: (id: string) => () => void;
  handleProductDuplicate: (id: string) => void;
  onVariantReorder: ReorderAction;
  onImageDelete: (id: string) => () => void;
  onSubmit: (data: ProductUpdatePageSubmitData) => SubmitPromise;
  onProductAssign: () => void;
  onBetterTogetherAssign: () => void;
  onBack?();
  onDelete();
  onReviewsDelete();
  onImageEdit?(id: string);
  onImageReorder?(event: { oldIndex: number; newIndex: number });
  onImageUpload(file: File);
  onSeoClick?();
  onVariantAdd?();
  onSetDefaultVariant(variant: ProductDetails_product_variants);
  onWarehouseConfigure();
  selectSort: any;
  setSelectSort: any;
  reviewsRefetch: () => Promise<any>;
  reviewsLoader: boolean;
  onRelatedProductReorder: ReorderAction
}

export interface ProductUpdatePageSubmitData extends ProductUpdatePageFormData {
  attributes: ProductAttributeInput[];
  collections: string[];
  addStocks: ProductStockInput[];
  updateStocks: ProductStockInput[];
  removeStocks: string[];
}

export const ProductUpdatePage: React.FC<ProductUpdatePageProps> = ({
  id,
  defaultWeightUnit,
  disabled,
  categories: categoryChoiceList,
  collections: collectionChoiceList,
  errors,
  fetchCategories,
  fetchCollections,
  fetchMoreCategories,
  fetchMoreCollections,
  images,
  slug,
  header,
  placeholderImage,
  product,
  // setProduct,
  saveButtonBarState,
  variants,
  warehouses,
  taxTypes,
  onProductAssign,
  onBetterTogetherAssign,
  onBack,
  onDelete,
  onReviewsDelete,
  // refetchReviews,
  selectSort,
  setSelectSort,
  reviewsData,
  reviewsRefetch,
  reviewsLoader,
  onImageDelete,
  onImageEdit,
  onImageReorder,
  onImageUpload,
  onSeoClick,
  onSubmit,
  onVariantAdd,
  onVariantsAdd,
  refetchProduct,
  onSetDefaultVariant,
  onVariantShow,
  onVariantReorder,
  handleProductDuplicate,
  onWarehouseConfigure,
  isChecked,
  selected,
  toggle,
  toggleAll,
  toolbar,
  selectedRelatedProd,
  selectedBetterTogetherProd,
  unAssignRelatedProduct,
  unAssignBetterTogetherProduct,
  openModalControl,
  isSelectedRelatedProd,
  isSelectedBetterTogetherProd,
  selectedListElements,
  selectedBetterTogetherListElements,
  betterTogetherProdToggle,
  betterTogetherProdToggleAll,
  relatedProdToggle,
  relatedProdToggleAll,
  onRelatedProductReorder
}) => {
  const classes = useStyles();
  const intl = useIntl();
  const navigate = useNavigator();
  const [searchList, setSearchList] = useState<
    Array<{
      name: string;
      value: string;
      productId: string;
    }>
  >([]);
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState<string | string[] | number>("");
  const productId = atob(id)?.split(":")[1];
  const productDetailsQuery = gql`
    query ProductDetails($id: ID, $slug: String) {
      product(id: $id, slug: $slug) {
        id
        slug
      }
    }
  `;
  const productVariantQuery = gql`
    query ProductVariantDetails($sku: String) {
      productVariant(sku: $sku) {
        id
        sku
        product {
          id
          name
        }
      }
    }
  `;
  const apolloClient = useApolloClient();
  const localizeDate = useDateLocalize();
  const [selectedCategory, setSelectedCategory] = useStateFromProps(
    product?.category?.name || ""
  );
  const [selectedCollections, setSelectedCollections] = useStateFromProps(
    getChoices(maybe(() => product.collections, []))
  );

  const [selectedTaxType, setSelectedTaxType] = useStateFromProps(
    product?.taxType.description
  );

  const initialDescription = maybe<RawDraftContentState>(() =>
    JSON.parse(product.descriptionJson)
  );

  const categories = getChoices(categoryChoiceList);
  const collections = getChoices(collectionChoiceList);
  // const currency = product?.variants[0]?.price.currency;
  const currency = product?.tags?.find(x => x.name === "multicurrency_USA")
    ?.name
    ? "USD"
    : "INR";

  const hasVariants = product?.productType?.hasVariants;
  const taxTypeChoices =
    taxTypes?.map(taxType => ({
      label: taxType.description,
      value: taxType.taxCode
    })) || [];

  const { data: pluginData } = usePluginDetailQuery({
    displayLoader: true,
    variables: { id: "plugin.advfeedsitemap" }
  });

  // to generate product url
  let url = slug && `/product/${slugify(slug)}/${productId}`;
  const baseUrl = localStorage.getItem("baseUrl");

  const disableProductId = pluginData?.plugin?.configuration[1]?.value;
  if (pluginData && pluginData?.plugin?.active && disableProductId === "true") {
    const productBase =
      pluginData?.plugin?.configuration?.find(
        x => x.name === "product_base_path"
      ).value || "product";
    const splitUrl = url?.split("/");
    const urlWithoutId =
      splitUrl?.length > 0 ? `/${productBase}/${splitUrl[2]}` : "";
    url = urlWithoutId;
  }

  const handleSearchQuery = async e => {
    e.preventDefault();
    e.stopPropagation();
    const searchId = Number(searchQuery);
    const x = "Product:" + searchQuery;
    const getId = btoa(x);
    const slugResponse = await apolloClient.query<any, any>({
      query: productDetailsQuery,
      variables: {
        slug: searchQuery,
        id: ""
      }
    });
    const skuResponse = await apolloClient.query<any, any>({
      query: productVariantQuery,
      variables: {
        sku: searchQuery
      }
    });
    const idResponse =
      searchId &&
      (await apolloClient.query<any, any>({
        query: productDetailsQuery,
        variables: {
          id: getId,
          slug: ""
        }
      }));
    setOpen(true);
    const slugName = slugResponse?.data?.product
      ? slugResponse?.data?.product?.slug
      : "Not Found";
    const skuName = skuResponse?.data?.productVariant
      ? skuResponse?.data?.productVariant?.sku
      : "Not Found";
    const idName = idResponse?.data?.product ? searchQuery : "Not Found";
    setSearchList([
      {
        name: "slug",
        value: slugName,
        productId:
          slugResponse?.data?.product && slugResponse?.data?.product?.id
      },
      {
        name: "sku",
        value: skuName,
        productId:
          skuResponse?.data?.productVariant &&
          skuResponse?.data?.productVariant?.product?.id
      },
      {
        name: "id",
        value: idName,
        productId: idResponse && idResponse?.data?.product?.id
      }
    ]);
    refetchProduct();
  };

  const onItemClick = item => {
    setSearchQuery("");
    setOpen(false);
    navigate(productUrl(item?.productId), false, true);
  };

  function redirectToPDP() {
    window.open(`${baseUrl}${url}`, "_blank");
  }

  return (
    <ProductUpdateForm
      onSubmit={onSubmit}
      product={product}
      categories={categories}
      collections={collections}
      selectedCollections={selectedCollections}
      setSelectedCategory={setSelectedCategory}
      setSelectedCollections={setSelectedCollections}
      setSelectedTaxType={setSelectedTaxType}
      taxTypes={taxTypeChoices}
      warehouses={warehouses}
    >
      {({ change, data, handlers, hasChanged, submit }) => (
        <>
          <Container>
            <AppHeader onBack={onBack}>
              {intl.formatMessage(sectionNames.products)}
            </AppHeader>

            <PageHeader
              title={
                header !== undefined ? `${header} #${productId}` : <Skeleton />
              }
            ></PageHeader>
            <div className={classes.rootHeader}>
              <div>
                {url && baseUrl && (
                  <IconButton
                    color="default"
                    onClick={redirectToPDP}
                    className={classes.icon}
                    data-test="view-product"
                  >
                    <Tooltip title="View Product">
                      <VisibilityIcon />
                    </Tooltip>
                  </IconButton>
                )}
                <IconButton
                  // color="default"
                  className={classes.icon}
                  data-test="duplicate-product"
                  onClick={() => handleProductDuplicate(product?.id)}
                  style={{ marginLeft: "0.5rem" }}
                  aria-label="Duplicate Product"
                >
                  <Tooltip title="Duplicate Product">
                    <FileCopyIcon />
                  </Tooltip>
                </IconButton>
              </div>
              <div className={classes.searchContainer}>
                <form
                  className={classes.SearchBar}
                  onSubmit={handleSearchQuery}
                >
                  <input
                    className={classes.searchInput}
                    placeholder="Search by Product id, slug and sku..."
                    value={searchQuery}
                    onChange={({ target: { value } }) => {
                      setSearchQuery(value);
                    }}
                  />
                  <SearchIcon className={classes.searchIcon} />
                </form>
                {open && searchQuery && (
                  <Paper className={classes.paper}>
                    <MenuList>
                      {searchList?.map((item, id) => {
                        return (
                          <MenuItem onClick={() => onItemClick(item)} key={id}>
                            {`${item.name}:  ${item.value}`}
                          </MenuItem>
                        );
                      })}
                    </MenuList>
                  </Paper>
                )}
              </div>
            </div>
            <CardSpacer />
            <Grid>
              <div>
                <ProductDetailsForm
                  data={data}
                  disabled={disabled}
                  errors={errors}
                  initialDescription={initialDescription}
                  onChange={change}
                />
                <CardSpacer />
                <ProductReviews
                  // productId={id}
                  onReviewsDelete={onReviewsDelete}
                  selectSort={selectSort}
                  setSelectSort={setSelectSort}
                  reviewsData={reviewsData}
                  reviewsRefetch={reviewsRefetch}
                  reviewsLoader={reviewsLoader}
                />
                <CardSpacer />
                <ProductImages
                  images={images}
                  placeholderImage={placeholderImage}
                  onImageDelete={onImageDelete}
                  onImageReorder={onImageReorder}
                  onImageEdit={onImageEdit}
                  onImageUpload={onImageUpload}
                />
                <CardSpacer />
                {data.attributes.length > 0 && (
                  <ProductAttributes
                    attributes={data.attributes}
                    errors={errors}
                    disabled={disabled}
                    onChange={handlers.selectAttribute}
                    onMultiChange={handlers.selectAttributeMultiple}
                  />
                )}
                <CardSpacer />
                {!!product?.productType && !hasVariants && (
                  <>
                    <ProductPricing
                      currency={currency}
                      data={data}
                      disabled={disabled}
                      errors={errors}
                      onChange={change}
                    />
                    <CardSpacer />
                  </>
                )}
                {hasVariants ? (
                  <ProductVariants
                    disabled={disabled}
                    variants={variants}
                    currency={currency}
                    product={product}
                    fallbackPrice={
                      product?.variants?.length
                        ? product.variants[0].price
                        : undefined
                    }
                    onRowClick={onVariantShow}
                    onVariantAdd={onVariantAdd}
                    onVariantsAdd={onVariantsAdd}
                    onVariantReorder={onVariantReorder}
                    onSetDefaultVariant={onSetDefaultVariant}
                    toolbar={toolbar}
                    isChecked={isChecked}
                    selected={selected}
                    toggle={toggle}
                    toggleAll={toggleAll}
                  />
                ) : (
                  <>
                    <ProductShipping
                      data={data}
                      disabled={disabled}
                      errors={errors}
                      weightUnit={product?.weight?.unit || defaultWeightUnit}
                      onChange={change}
                    />
                    <CardSpacer />
                    <ProductStocks
                      data={data}
                      disabled={disabled}
                      hasVariants={false}
                      errors={errors}
                      stocks={data.stocks}
                      warehouses={warehouses}
                      onChange={handlers.changeStock}
                      onFormDataChange={change}
                      onWarehouseStockAdd={handlers.addStock}
                      onWarehouseStockDelete={handlers.deleteStock}
                      onWarehouseConfigure={onWarehouseConfigure}
                    />
                  </>
                )}
                <CardSpacer />
                <AssignedProductsList
                  onRelatedProductReorder={onRelatedProductReorder}
                  products={selectedRelatedProd ? selectedRelatedProd : []}
                  disabled={false}
                  onRowClick={id => () => navigate(productUrl(id))}
                  selected={selectedListElements.length}
                  isChecked={isSelectedRelatedProd}
                  toggle={relatedProdToggle}
                  toggleAll={relatedProdToggleAll}
                  toolbar={
                    <Button
                      color="primary"
                      onClick={() =>
                        openModalControl("unassign", {
                          ids: selectedListElements
                        })
                      }
                    >
                      <FormattedMessage
                        defaultMessage="Unassign"
                        description="unassign product from related products, button"
                        id="unassignRealtedProduct"
                      />
                    </Button>
                  }
                  sectionName="Related Products"
                  assignClickHandler={onProductAssign}
                  unassignClickHandler={unAssignRelatedProduct}
                />
                <CardSpacer />

                <AssignedBetterProductsList
                  products={
                    selectedBetterTogetherProd ? selectedBetterTogetherProd : []
                  }
                  disabled={false}
                  onRowClick={id => () => navigate(productUrl(id))}
                  selected={selectedBetterTogetherListElements.length}
                  isChecked={isSelectedBetterTogetherProd}
                  toggle={betterTogetherProdToggle}
                  toggleAll={betterTogetherProdToggleAll}
                  toolbar={
                    <Button
                      color="primary"
                      onClick={() =>
                        openModalControl("unassign-better-together", {
                          ids: selectedBetterTogetherListElements
                        })
                      }
                    >
                      <FormattedMessage
                        defaultMessage="Unassign"
                        description="unassign product from better_together products, button"
                        id="unassignBetterTogetherProduct"
                      />
                    </Button>
                  }
                  sectionName="Better Together"
                  assignClickHandler={onBetterTogetherAssign}
                  unassignClickHandler={unAssignBetterTogetherProduct}
                />
                <CardSpacer />
                <SeoForm
                  errors={errors}
                  title={data.seoTitle}
                  titlePlaceholder={data.name}
                  description={data.seoDescription}
                  descriptionPlaceholder={maybe(() =>
                    convertFromRaw(data.description)
                      .getPlainText()
                      .slice(0, 300)
                  )}
                  slug={data.slug}
                  slugPlaceholder={data.name}
                  loading={disabled}
                  onClick={onSeoClick}
                  onChange={change}
                  helperText={intl.formatMessage({
                    defaultMessage:
                      "Add search engine title and description to make this product easier to find"
                  })}
                />
                <CardSpacer />
                <Metadata data={data} onChange={handlers.changeMetadata} />
              </div>
              <div>
                <ProductOrganization
                  canChangeType={false}
                  categories={categories}
                  categoryInputDisplayValue={selectedCategory}
                  collections={collections}
                  collectionsInputDisplayValue={selectedCollections}
                  data={data}
                  disabled={disabled}
                  errors={errors}
                  fetchCategories={fetchCategories}
                  fetchCollections={fetchCollections}
                  fetchMoreCategories={fetchMoreCategories}
                  fetchMoreCollections={fetchMoreCollections}
                  productType={product?.productType}
                  onCategoryChange={handlers.selectCategory}
                  onCollectionChange={handlers.selectCollection}
                />
                <CardSpacer />
                <Tags
                  tagList={maybe(() => product.tags.map(item => item.name))}
                  id={product?.id}
                  onRefetch={refetchProduct}
                />
                <CardSpacer />
                <AvailabilityCard
                  data={data}
                  errors={errors}
                  disabled={disabled}
                  messages={{
                    hiddenLabel: intl.formatMessage({
                      defaultMessage: "Not published",
                      description: "product label"
                    }),
                    hiddenSecondLabel: intl.formatMessage(
                      {
                        defaultMessage: "will become published on {date}",
                        description: "product publication date label"
                      },
                      {
                        date: localizeDate(data.publicationDate, "L")
                      }
                    ),
                    visibleLabel: intl.formatMessage({
                      defaultMessage: "Published",
                      description: "product label"
                    })
                  }}
                  onChange={change}
                />
                <CardSpacer />
                <ProductTaxes
                  data={data}
                  disabled={disabled}
                  selectedTaxTypeDisplayName={selectedTaxType}
                  taxTypes={taxTypes}
                  onChange={change}
                  onTaxTypeChange={handlers.selectTaxRate}
                />
              </div>
            </Grid>
            <SaveButtonBar
              onCancel={onBack}
              onDelete={onDelete}
              onSave={submit}
              state={saveButtonBarState}
              disabled={disabled || !hasChanged}
            />
          </Container>
        </>
      )}
    </ProductUpdateForm>
  );
};
ProductUpdatePage.displayName = "ProductUpdatePage";
export default ProductUpdatePage;
