import plusIcon from "@assets/images/plus-icon.svg";
import { Checkbox, FormControlLabel, FormLabel } from "@material-ui/core";
import Avatar from "@material-ui/core/Avatar";
import IconButton from "@material-ui/core/IconButton";
import makeStyles from "@material-ui/core/styles/makeStyles";
import TextField from "@material-ui/core/TextField";
import Typography from "@material-ui/core/Typography";
import DeleteIcon from "@material-ui/icons/Delete";
import EditIcon from "@material-ui/icons/Edit";
import AssignProductDialog from "@saleor/components/AssignProductDialog";
import SingleSelectField from "@saleor/components/SingleSelectField";
import { DEFAULT_INITIAL_SEARCH_DATA } from "@saleor/config";
import { AssignedProductsList as TAssignedProductsList } from "@saleor/discounts/types/AssignedProductsList";
import useShop from "@saleor/hooks/useShop";
import Image from "@saleor/icons/Image";
import { maybe } from "@saleor/misc";
import useProductSearch from "@saleor/searches/useProductSearch";
import { isNil, set } from "lodash";
// import classNames from "classnames";
import { isObject } from "lodash";
import React, { Fragment, useCallback, useEffect, useState } from "react";
import { useApolloClient } from "react-apollo";
import { useIntl } from "react-intl";
import FormSpacer from "../../../components/FormSpacer";
import Hr from "../../../components/Hr";
import useNotifier from "../../../hooks/useNotifier";
import { productSkusQuery } from "../../../products/queries";

import { VoucherDetailsPageFormData } from "../VoucherDetailsPage";
import { updateConditionField } from "./conditionUpdateHandler";
import { Field, Fields } from "./Fields";
import { useActionJson } from "./useActionJson";
import ControlledCheckbox from "@saleor/components/ControlledCheckbox";

export const useStyles = makeStyles(
  theme => ({
    addMoreActionsWrapper: {
      marginLeft: "auto"
    },
    addMoreContent: {
      "& .add-more-actions-text": {
        marginLeft: "1rem"
      },
      alignItems: "center",
      cursor: "pointer",
      display: "inline-flex"
    },
    avatar: {
      "& svg": {
        height: "100%",
        width: "100%"
      },
      background: "none",
      border: `1px solid ${theme.palette.divider}`,
      borderRadius: 2,
      color: "#bdbdbd",
      display: "inline-flex",
      height: "100%",
      padding: theme.spacing(0.5),
      width: "100%"
    },
    discountTypeDropdown: {
      maxWidth: "35ch"
    },
    discountValueField: {
      maxWidth: "20ch"
    },
    fieldsWrapper: {
      "& .input-field:not(:last-of-type)": {
        marginRight: "1rem"
      },
      display: "flex"
    },
    countFields: {
      display: "flex",
      alignItems: "center",
      gap: "1rem"
    },
    gridMargin: {
      margin: theme.spacing(1)
    },
    inputsWrapper: {
      display: "flex"
    },
    leftSpace: {
      marginLeft: "1rem"
    },
    menuIcon: {
      "& svg": {
        height: 32,
        width: 32
      },
      display: "inline-block",
      position: "relative",
      top: 8
    },
    menuIconDark: {
      "& path": {
        fill: theme.palette.common.white
      }
    },
    menuIconSmall: {
      left: -5
    },
    numberInput: {
      padding: theme.spacing(1.5),
      textAlign: "right"
    },
    productFieldsWrapper: {
      "& .fields-wrapper": {
        "& > *:not(:first-child)": {
          marginTop: "1rem"
        },
        display: "flex",
        flexDirection: "column",
        marginInlineStart: "4rem"
      },
      "&:not(:first-child)": {
        marginTop: "2rem"
      },
      display: "flex",
      justifyContent: "space-between",
      marginTop: "1rem"
    },
    productWrapper: {
      "& .product-edit-btn": {
        position: "absolute",
        right: "0",
        top: "0"
      },
      "& .product-name-text": {
        "-webkit-box-orient": "vertical",
        "-webkit-line-clamp": "2",
        display: "-webkit-box",
        marginTop: "0.5rem",
        maxHeight: "3rem",
        overflow: "hidden"
      },
      cursor: "pointer",
      height: "calc(20ch + 3rem)",
      position: "relative",
      width: "20ch"
    },
    selectImageWrapper: {
      "& img": {
        height: "100%",
        objectFit: "contain",
        width: "100%"
      },
      height: "20ch",
      textAlign: "center",
      width: "20ch"
    },
    rightSpace: {
      marginRight: "1rem"
    },

    actionTypeSelectField: {
      maxWidth: "35ch"
    },
    wrapper: {
      alignItems: "center",
      display: "flex"
    },
    deleteWrapper: {
      display: "flex",
      alignItems: "flex-start",
      width: "100%",
      justifyContent: "space-around"
    }
  }),
  { name: "ActionJSONHelpers" }
);

export interface IField {
  label: string;
  field_value: string;
  indicator: string;
}

export interface IActions {
  type_label: string;
  type_value: string;
  type_fields: IField[];
}

export const actions = [
  {
    rule_name: "dis-1",
    type_label: "Add Checkout Discount",
    type_value: "add_discount_to_checkout",
    type_fields: [
      {
        label: "Percent",
        field_value: "percent",
        indicator: "percent"
      },
      {
        label: "Fixed Amount",
        field_value: "fixed_amt",
        indicator: "money"
      }
    ]
  },
  {
    rule_name: "dis-1",
    type_label: "Add Discount to Item Total",
    type_value: "add_discount_to_item_total",
    type_fields: [
      {
        label: "Percent",
        field_value: "percent",
        indicator: "percent"
      },
      {
        label: "Fixed Amount",
        field_value: "fixed_amt",
        indicator: "money"
      }
    ]
  },
  {
    rule_name: "add-1",
    type_label: "Discount Item",
    type_value: "discount_item",
    type_fields: [
      {
        label: "Quantity",
        field_value: "qty",
        indicator: "number"
      },
      {
        label: "Step Quantity",
        field_value: "step_qty",
        indicator: "number"
      }
    ]
  },
  {
    rule_name: "add-1",
    type_label: "Free Product",
    type_value: "add_sku_to_checkout",
    type_fields: [
      {
        label: "Quantity",
        field_value: "qty",
        indicator: "number"
      },
      {
        label: "Step Quantity",
        field_value: "step_qty",
        indicator: "number"
      },
      {
        label: "Select Product",
        field_value: "sku",
        indicator: "product"
      },
      {
        label: "Is Multiple",
        field_value: "is_multiple",
        indicator: "switch"
      }
    ]
  },
  // {
  //   rule_name: "dis-1",
  //   type_label: "Bundle Discount",
  //   type_value: "bundle_discount",
  //   type_fields: [
  //     {
  //       label: "Individual Bundle Discount",
  //       field_value: "bundle",
  //       indicator: "bundle_type"
  //     },
  //     {
  //       label: "Whole Bundle Discount",
  //       field_value: "whole_bundle_discount",
  //       indicator: "bundle_type"
  //     }
  //   ]
  // }
];

export interface IActionJSONHelperProps {
  formData: VoucherDetailsPageFormData;
  updateFormHandler: (data: VoucherDetailsPageFormData) => void;
  allProducts: TAssignedProductsList;
}

export const ActionJSONHelper: React.FC<IActionJSONHelperProps> = ({
  formData,
  updateFormHandler,
  allProducts
}) => {
  const classes = useStyles({});
  const notify = useNotifier();
  const intl = useIntl();
  const {
    loadMore: loadMoreProducts,
    search: searchProducts,
    result: searchProductsOpts
  } = useProductSearch({
    variables: DEFAULT_INITIAL_SEARCH_DATA
  });
  const [actionsData] = useActionJson(formData.actionJson);
  const apolloClient = useApolloClient();
  const shop = useShop();
  const parsedJson = maybe(() => JSON.parse(formData?.actionJson), {});

  const [multipleLine, setMultipleLine] = useState(false)
  // Discount value as well as type will be stored in state as well as formData
  // We sync both required
  // To solve issue of: single field for discount type: Either fixed/percent based
  //                  : Discount value should be stored with decimals (12.34)
  // but onChange updation results in invalid value: 12.
  // i.e. We are parsing string into JSON/JS object for updating
  // const [bundleCount, setBundleCount] = useState<number>(1);
  const [selectedBundleProducts, setSelectedBundleProducts] = useState<any>([]);
  const [discountType, setDiscountType] = useState(null);
  const [bundleType, setBundleType] = useState<any>(null);
  // const [qtyArray, setQtyArray] = useState<any>([]);
  // const [unitPriceArray, setUnitPriceArray] = useState<any>([]);
  const initialBundle = parsedJson["dis-1"]?.bundle_discount;
  const [bundleArray, setBundleArray] = useState<
    Array<{
      quantity: number;
      unit_price: number;
      sku: string;
    }>
  >([
    {
      quantity: 0,
      unit_price: 0,
      sku: ""
    }
  ]);
  const [wholeBundleArray, setWholeBundleArray] = useState({
    bundle_price: 0,
    max_items_count: 0,
    min_items_count: 0
  });
  const [discountValue, setDiscountValue] = useState(null);
  const [selectedProducts, setSelectedProducts] = useState<any>([]);
  const [openVoucherProductModal, setOpenVoucherProductModal] = useState(null);
  const ruleIndex = 0;
  const actionIndex = 0;
  const ruleName = actionsData?.[ruleIndex]?.rule_name;
  const currentActionValues = actionsData?.[ruleIndex]?.values?.[actionIndex];
  const actionType = currentActionValues?.action_name;
  const selectedProductsSku = currentActionValues?.sku;
  const shouldSelectDiscountType =
    actionType === "add_discount_to_checkout" ||
    actionType === "add_discount_to_item_total";

  const shouldSelectBundleType = actionType === "bundle_discount";

  const updateAction = useCallback(
    (fieldName, updatedValue) => {
      const updatedActionData = updateField(formData, fieldName, updatedValue);
      updateFormHandler(updatedActionData);
    },
    [formData, updateFormHandler, actionType, ruleName]
  );

  const updateCondition = useCallback(
    (_formData, updateType, fieldName, updatedValue) =>
      updateConditionField(_formData, {
        updateType,
        fieldName,
        updatedValue
      }),
    [updateFormHandler]
  );

  /**
   * Set discount type: fixed/percent based.
   * Get value either for voucher details/create page
   * i.e. pre-filled form or newly add info
   */
  useEffect(() => {
    if (!shouldSelectDiscountType) {
      return;
    }
    if (currentActionValues?.percent && currentActionValues?.percent >= 0) {
      setDiscountType({ value: "percent" });
    } else if (currentActionValues?.fixed_amt) {
      setDiscountType({ value: "fixed_amt" });
    }
    if (currentActionValues.not_valid_on_multiple_line_items) {
      setMultipleLine(currentActionValues.not_valid_on_multiple_line_items)
    }
  }, [actionsData]);

  const getSelectedProducts = async () => {
    let products = []
    const skuLength = selectedProductsSku?.length

    if (skuLength > 0 && selectedProductsSku[skuLength - 1] !== null) {
      const skuResponse = await apolloClient.query<any, any>({
        query: productSkusQuery,
        variables: {
          sku: selectedProductsSku
        }
      });
      products = skuResponse?.data?.productSkus?.map(productSku => productSku?.product)
      const finalProducts = selectedProductsSku?.map(_sku => {
        if (!_sku) {
          return null;
        }
        return products?.find(product => product?.variants[0]?.sku === _sku)
      })
      setSelectedProducts(finalProducts || null);
    }
  }

  const getSelectedBundle = async (selectedSkus) => {
    let products = []
    const skuLength = selectedSkus?.length

    if (skuLength > 0 && selectedSkus[skuLength - 1] !== null) {
      const skuResponse = await apolloClient.query<any, any>({
        query: productSkusQuery,
        variables: {
          sku: selectedSkus
        }
      });
      products = skuResponse?.data?.productSkus?.map(productSku => productSku?.product)
      const finalProducts = selectedSkus?.map(_sku => {
        if (!_sku) {
          return null;
        }
        return products?.find(product => product?.variants[0]?.sku === _sku)
      })
      setSelectedBundleProducts(finalProducts || null);
    }
  }

  /**
   * Set products (object with name/sku/image, etc.)
   * from the array of only SKU
   */
  useEffect(() => {
    getSelectedProducts();
  }, [allProducts, selectedProductsSku]);

  const actionFields =
    actionType &&
    actions.find(action => action.type_value === actionType)?.type_fields;

  const productInputField = actionFields?.find(
    fields => fields.indicator === "product"
  );

  useEffect(() => {
    Array.isArray(initialBundle?.bundle) && getSelectedBundle(initialBundle?.bundle?.map(product => product?.sku))
    initialBundle &&
      setBundleType(
        initialBundle["whole_bundle_discount"] !== undefined
          ? { value: "whole_bundle_discount" }
          : { value: "bundle" }
      );
    setBundleArray(
      initialBundle?.bundle?.length
        ? [...initialBundle?.bundle]
        : [
          {
            quantity: 0,
            unit_price: 0,
            sku: ""
          }
        ]
    );
    setWholeBundleArray(
      initialBundle?.whole_bundle_discount
        ? { ...initialBundle?.whole_bundle_discount }
        : {
          bundle_price: 0,
          max_items_count: 0,
          min_items_count: 0
        }
    );
  }, [allProducts]);

  const chosenDiscountFields =
    discountType?.value &&
    actionFields?.find(field => field.field_value === discountType?.value);

  useEffect(() => {
    setDiscountValue(
      maybe(() => currentActionValues?.[discountType?.value], 0)
    );
  }, [actionsData, discountType]);

  /**
   * Update user input into formData using
   * @param _formData Object containing current form state
   * @param fieldName A string indicating what type of action/condition to run or with what key to store the data
   * @param updatedValue A string indicating updated value for the specified key
   * @returns VoucherDetailsPageFormData | null
   */
  const updateField = (
    _formData: VoucherDetailsPageFormData,
    fieldName: string,
    updatedValue: unknown
  ): VoucherDetailsPageFormData | null => {
    try {
      const updatedData = { ..._formData };
      const parsedAction = maybe(() => JSON.parse(updatedData.actionJson), {});
      const prevValues = parsedAction[ruleName]?.[actionType];

      if (fieldName === "ACTION_NAME") {
        const _ruleName = actions.find(
          action => action.type_value === updatedValue
        )?.rule_name;

        delete parsedAction[ruleName];
        set(parsedAction, `${_ruleName}.${updatedValue}`, {});

        if (updatedValue === "add_sku_to_checkout") {
          parsedAction[_ruleName][updatedValue] = [{ is_multiple: false }];
        }
      } else if (fieldName === "CHANGE_DISCOUNT_TYPE") {
        parsedAction[ruleName][actionType] = {
          [updatedValue as string]: 0
        };
      } else if (fieldName === "CHANGE_BUNDLE_TYPE") {
        if (updatedValue === "whole_bundle_discount") {
          parsedAction[ruleName][actionType] = {
            bundle: [{}],
            [updatedValue as string]: {}
          };
        } else {
          parsedAction[ruleName][actionType] = {
            [updatedValue as string]: [{}]
          };
        }
      } else if (actionType === "add_sku_to_checkout") {
        if (isObject(parsedAction[ruleName][actionType]?.[0])) {
          parsedAction[ruleName][actionType][0][fieldName] = updatedValue;
        } else {
          parsedAction[ruleName][actionType] = [{ [fieldName]: updatedValue }];
        }
      } else if (
        actionType === "add_discount_to_checkout" ||
        actionType === "add_discount_to_item_total" ||
        actionType === "discount_item"
      ) {
        if (fieldName === "not_valid_on_multiple_line_items") {
          parsedAction[ruleName][actionType] = {
            ...prevValues,
            [fieldName]: updatedValue
          };
        } else if (!updatedValue) {
          delete parsedAction[ruleName][actionType][fieldName];
        } else {
          parsedAction[ruleName][actionType] = {
            ...prevValues,
            [fieldName]: updatedValue
          };
        }
      } else {
        return null;
      }
      updatedData.actionJson = JSON.stringify(parsedAction);
      return updatedData;
    } catch (error) {
      console.error(error);
    }
    return null;
  };

  const arrayUpdateField = (fieldName, fieldIndex, updatedValue) => {
    try {
      const updatedData = { ...formData };
      const parsedAction = maybe(() => JSON.parse(updatedData.actionJson), {});
      const prevValues = parsedAction[ruleName]?.[actionType];

      if (fieldName === "ADD_ITEM") {
        parsedAction[ruleName][actionType] = [
          ...prevValues,
          { is_multiple: false }
        ];
      } else if (fieldName === "DELETE_ITEM") {
        parsedAction[ruleName][actionType].splice(fieldIndex, 1);
      } else if (actionType === "add_sku_to_checkout") {
        parsedAction[ruleName][actionType][fieldIndex][
          fieldName
        ] = updatedValue;
      } else {
        return null;
      }
      updatedData.actionJson = JSON.stringify(parsedAction);
      updateFormHandler(updatedData);
    } catch (error) {
      console.error(error);
    }
  };

  const bundleArrayUpdateField = (
    fieldName,
    fieldIndex,
    updatedValue,
    bundleTypeValue
  ) => {
    try {
      const updatedData = { ...formData };
      const parsedAction = maybe(() => JSON.parse(updatedData.actionJson), {});
      const prevValues = parsedAction[ruleName]?.[actionType][bundleTypeValue];

      if (fieldName === "ADD_ITEM" && prevValues) {
        parsedAction[ruleName][actionType][bundleTypeValue] = [
          ...prevValues,
          {}
        ];
      } else if (fieldName === "DELETE_ITEM" && prevValues) {
        parsedAction[ruleName][actionType][bundleTypeValue].splice(
          fieldIndex,
          1
        );
      } else if (
        bundleType?.value === "bundle" &&
        bundleTypeValue === "bundle" &&
        prevValues
      ) {
        parsedAction[ruleName][actionType][bundleTypeValue][fieldIndex][
          fieldName
        ] = updatedValue;
      } else if (bundleType?.value === "whole_bundle_discount") {
        if (bundleTypeValue === "whole_bundle_discount" && prevValues) {
          parsedAction[ruleName][actionType][bundleTypeValue][
            fieldName
          ] = updatedValue;
        } else if (bundleTypeValue === "bundle" && prevValues) {
          parsedAction[ruleName][actionType][bundleTypeValue][fieldIndex][
            fieldName
          ] = updatedValue;
          parsedAction[ruleName][actionType][bundleTypeValue][fieldIndex][
            "quantity"
          ] = 10;
          parsedAction[ruleName][actionType][bundleTypeValue][fieldIndex][
            "unit_price"
          ] = 10000;
        }
      } else {
        return null;
      }
      updatedData.actionJson = JSON.stringify(parsedAction);
      updateFormHandler(updatedData);
    } catch (error) {
      console.error(error);
    }
  };

  const actionTypeChangeHandler = event => {
    const updatedActionData = updateField(
      formData,
      "ACTION_NAME",
      event.target.value
    );
    const _ruleName = actions.find(
      action => action.type_value === event.target.value
    )?.rule_name;
    const updatedConditionData = updateCondition(
      updatedActionData,
      "ADD_RULE_NAME",
      "",
      _ruleName
    );
    if (updatedConditionData) {
      updateFormHandler(updatedConditionData);
    }
  };

  const resetBundle = () => {
    setSelectedBundleProducts([]);
    setBundleArray([
      {
        quantity: 0,
        unit_price: 0,
        sku: ""
      }
    ]);
    setWholeBundleArray({
      bundle_price: 0,
      max_items_count: 0,
      min_items_count: 0
    });
  };

  const resetFreeProducts = () => {
    setSelectedProducts([]);
  };

  const actionTypeOptions = actions.map(action => ({
    label: action.type_label,
    value: action.type_value
  }));

  const discountTypeChoices = [
    {
      label: "Fixed Discount ₹",
      value: "fixed_amt"
    },
    {
      label: "Percent Discount %",
      value: "percent"
    }
  ];

  const bundleTypeChoices = [
    {
      label: "Individual Bundle Discount",
      value: "bundle"
    },
    {
      label: "Whole Bundle Discount",
      value: "whole_bundle_discount"
    }
  ];

  return (
    <>
      <div className={classes.wrapper} style={{ marginTop: "1rem" }}>
        <SingleSelectField
          className={classes.actionTypeSelectField}
          label="Action Type"
          name="action-type"
          choices={actionTypeOptions}
          value={actionType || ""}
          onChange={event => {
            actionTypeChangeHandler(event);
            resetFreeProducts();
            resetBundle();
            setMultipleLine(false)
          }}
        />

        <>
          {!productInputField && !shouldSelectDiscountType && actionType && (
            <div
              className={classes.fieldsWrapper}
              style={{ marginLeft: "2rem" }}
            >
              <Fields formData={formData} fieldUpdateFn={updateAction} />
            </div>
          )}

          {/* Show select dropdown to choose discount type (percent/fixed amount) */}
          {shouldSelectDiscountType && (
            <SingleSelectField
              className={`${classes.leftSpace} ${classes.rightSpace} ${classes.discountTypeDropdown}`}
              label="Discount Type"
              name="discount-type"
              choices={discountTypeChoices}
              value={discountType?.value}
              onChange={event => {
                updateAction("CHANGE_DISCOUNT_TYPE", event.target.value);
                setDiscountType({ value: event.target.value });
                setMultipleLine(false)
              }}
            />
          )}

          {shouldSelectBundleType && (
            <SingleSelectField
              className={`${classes.leftSpace} ${classes.rightSpace} ${classes.discountTypeDropdown}`}
              label="Bundle Type"
              name="bundle-type"
              choices={bundleTypeChoices}
              value={bundleType?.value}
              onChange={event => {
                updateAction("CHANGE_BUNDLE_TYPE", event.target.value);
                setBundleType({ value: event.target.value });
                resetBundle();
              }}
            />
          )}

          {shouldSelectDiscountType && (
            <TextField
              className={classes.discountValueField}
              key={chosenDiscountFields?.field_value}
              fullWidth={false}
              label={chosenDiscountFields?.label}
              name={chosenDiscountFields?.field_value}
              InputProps={{
                endAdornment:
                  chosenDiscountFields?.indicator === "money"
                    ? maybe(() => shop?.defaultCurrency)
                    : "%"
              }}
              value={discountValue || ""}
              onChange={event => {
                setDiscountValue(event.target.value);
              }}
              onBlur={() =>
                updateAction(
                  discountType?.value,
                  Number.parseFloat(discountValue)
                )
              }
            />
          )}

          {actionType === "add_sku_to_checkout" && (
            <div
              className={classes.addMoreActionsWrapper}
              onClick={() => {
                if (selectedProductsSku.length === selectedProducts.length) {
                  arrayUpdateField("ADD_ITEM", "", "")
                } else {
                  notify({
                    status: "error",
                    text: intl.formatMessage({
                      defaultMessage: "Empty item in free products, please select product!",
                      description: "add product",
                      id: "add_product"
                    })
                  });
                }
              }}
            >
              <div className={classes.addMoreContent}>
                <img
                  className="add-more-actions-img"
                  src={plusIcon}
                  alt=""
                />
                <Typography className="add-more-actions-text">
                  Add Action
                </Typography>
              </div>
            </div>
          )}

          {actionType === "bundle_discount" && (
            <div
              className={classes.addMoreActionsWrapper}
              onClick={() => {
                if (bundleArray.length === selectedBundleProducts.length) {
                  setBundleArray(prevArray => {
                    return [
                      ...prevArray,
                      {
                        quantity: 0,
                        unit_price: 0,
                        sku: ""
                      }
                    ];
                  });
                  bundleArrayUpdateField("ADD_ITEM", "", "", "bundle");
                } else {
                  notify({
                    status: "error",
                    text: intl.formatMessage({
                      defaultMessage: "Empty item in bundle discount, please select product!",
                      description: "add product",
                      id: "add_product"
                    })
                  });
                }
              }}
            >
              <div className={classes.addMoreContent}>
                <img className="add-more-actions-img" src={plusIcon} alt="" />
                <Typography className="add-more-actions-text">
                  Add Product
                </Typography>
              </div>
            </div>
          )}
        </>
      </div>

      {actionType === "add_sku_to_checkout" && (
        <div>
          {[...Array(currentActionValues?.actions_count)].map((_, index) => {
            const valueSet = currentActionValues;
            return (
              <Fragment key={index}>
                <div className={classes.productFieldsWrapper}>
                  <div className={classes.inputsWrapper}>
                    <div className={classes.productWrapper}>
                      <div
                        className={classes.selectImageWrapper}
                        onClick={() => setOpenVoucherProductModal(index)}
                      >
                        {!selectedProducts?.[index]?.thumbnail?.url && (
                          <Avatar className={classes.avatar}>
                            <Image color="primary" />
                          </Avatar>
                        )}
                        {selectedProducts?.[index]?.thumbnail?.url && (
                          <img
                            src={selectedProducts?.[index]?.thumbnail?.url}
                            alt=""
                          />
                        )}
                      </div>
                      <Typography
                        className="product-name-text"
                        align="center"
                        onClick={() => setOpenVoucherProductModal(index)}
                      >
                        {selectedProducts?.[index]?.name || "Select a product"}
                      </Typography>
                      <IconButton
                        className="product-edit-btn"
                        color="primary"
                        onClick={() => setOpenVoucherProductModal(index)}
                      >
                        <EditIcon />
                      </IconButton>
                    </div>

                    <div className="fields-wrapper">
                      {actionFields?.map(field => (
                        <Field
                          value={valueSet?.[field.field_value]?.[index]}
                          field={field}
                          fieldUpdateFn={(fieldName, updatedValue) =>
                            arrayUpdateField(fieldName, index, updatedValue)
                          }
                          key={`${field.field_value}-${index}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="delete-wrapper">
                    <IconButton
                      className="action-delete-btn"
                      color="primary"
                      onClick={() => {
                        setSelectedProducts(prevSelectedProducts => {
                          prevSelectedProducts.splice(index, 1);
                          return prevSelectedProducts;
                        });
                        arrayUpdateField("DELETE_ITEM", index, "")
                      }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </div>
                </div>

                {openVoucherProductModal === index && (
                  <AssignProductDialog
                    confirmButtonState="default"
                    hasMore={
                      searchProductsOpts.data?.search.pageInfo.hasNextPage
                    }
                    open={openVoucherProductModal === index}
                    onFetch={searchProducts}
                    onFetchMore={loadMoreProducts}
                    loading={searchProductsOpts.loading}
                    onClose={() => setOpenVoucherProductModal(null)}
                    onSubmit={products => {
                      arrayUpdateField(
                        "sku",
                        index,
                        products[0]?.variants?.[0]?.sku || ""
                      );

                      setOpenVoucherProductModal(null);
                    }}
                    products={maybe(() =>
                      searchProductsOpts.data.search.edges
                        .map(edge => edge.node)
                        .filter(suggestedProduct => suggestedProduct.id)
                        .filter(item => item?.isPublished)
                    )}
                    selectedItems={
                      selectedProducts?.[index]
                        ? [selectedProducts?.[index]?.variants?.[0].sku]
                        : []
                    }
                    isMulti={false}
                  />
                )}
              </Fragment>
            );
          })}
        </div>
      )}

      {bundleType?.value === "whole_bundle_discount" && (
        <>
          <FormSpacer />
          <div className={classes.countFields}>
            <FormLabel style={{ width: 200 }}>
              Whole bundle discount:{" "}
            </FormLabel>
            <div className={classes.fieldsWrapper}>
              <TextField
                className="input-field"
                label="Bundle Price"
                name="bundle_price"
                inputProps={{
                  min: 0,
                  type: "number"
                }}
                onChange={event => {
                  bundleArrayUpdateField(
                    "bundle_price",
                    "",
                    +event?.target?.value,
                    "whole_bundle_discount"
                  );
                  setWholeBundleArray(prevBundleArray => {
                    prevBundleArray.bundle_price = Number(event?.target?.value);
                    return prevBundleArray;
                  });
                }}
                value={
                  wholeBundleArray?.bundle_price !== 0 &&
                  wholeBundleArray?.bundle_price
                }
              />
              <TextField
                className="input-field"
                label="Min items"
                name="min_items_count"
                inputProps={{
                  min: 0,
                  type: "number"
                }}
                onChange={event => {
                  bundleArrayUpdateField(
                    "min_items_count",
                    "",
                    +event?.target?.value,
                    "whole_bundle_discount"
                  );
                  setWholeBundleArray(prevBundleArray => {
                    prevBundleArray.min_items_count = Number(
                      event?.target?.value
                    );
                    return prevBundleArray;
                  });
                }}
                value={
                  wholeBundleArray?.min_items_count !== 0 &&
                  wholeBundleArray?.min_items_count
                }
              />
              <TextField
                className="input-field"
                label="Max items"
                name="max_items_count"
                inputProps={{
                  min: 0,
                  type: "number"
                }}
                onChange={event => {
                  bundleArrayUpdateField(
                    "max_items_count",
                    "",
                    +event?.target?.value,
                    "whole_bundle_discount"
                  );
                  setWholeBundleArray(prevBundleArray => {
                    prevBundleArray.max_items_count = Number(
                      event?.target?.value
                    );
                    return prevBundleArray;
                  });
                }}
                value={
                  wholeBundleArray?.max_items_count !== 0 &&
                  wholeBundleArray?.max_items_count
                }
              />
            </div>
          </div>
          <FormSpacer />
          <Hr />
        </>
      )}

      {shouldSelectDiscountType && discountType?.value && (
        <>
          <FormSpacer />
          <FormControlLabel
            control={
              <Checkbox
                checked={multipleLine}
                onChange={e => {
                  setMultipleLine(e.target.checked);
                  updateAction(
                    "not_valid_on_multiple_line_items",
                    (e.target.checked)
                  )
                }}
              />
            }
            label="Not valid on multiple line items"
          />
        </>
      )}

      {actionType === "bundle_discount" && (
        <div>
          {[...Array(bundleArray.length)].map((_, index) => {
            return (
              <Fragment key={index}>
                <div className={classes.productFieldsWrapper}>
                  <div className={classes.inputsWrapper}>
                    <div className={classes.productWrapper}>
                      <div
                        className={classes.selectImageWrapper}
                        onClick={() => setOpenVoucherProductModal(index)}
                      >
                        {!selectedBundleProducts?.[index]?.thumbnail?.url && (
                          <Avatar className={classes.avatar}>
                            <Image color="primary" />
                          </Avatar>
                        )}
                        {selectedBundleProducts?.[index]?.thumbnail?.url && (
                          <img
                            src={
                              selectedBundleProducts?.[index]?.thumbnail?.url
                            }
                            alt=""
                          />
                        )}
                      </div>
                      <Typography
                        className="product-name-text"
                        align="center"
                        onClick={() => setOpenVoucherProductModal(index)}
                      >
                        {bundleArray?.[index]?.sku ||
                          "Select a product"}
                        {/* {selectedBundleProducts?.[index]?.name ||
                          "Select a product"} */}
                      </Typography>
                      <IconButton
                        className="product-edit-btn"
                        color="primary"
                        onClick={() => setOpenVoucherProductModal(index)}
                      >
                        <EditIcon />
                      </IconButton>
                    </div>
                  </div>

                  <div className={classes.deleteWrapper}>
                    {bundleType?.value !== "whole_bundle_discount" && (
                      <div className="fields-wrapper">
                        <TextField
                          key={`quantity-${index}`}
                          className="input-field"
                          label="Quantity"
                          name="quantity"
                          inputProps={{
                            min: 0,
                            type: "number"
                          }}
                          onChange={event => {
                            bundleArrayUpdateField(
                              "quantity",
                              index,
                              +event.target.value,
                              "bundle"
                            );
                            setBundleArray(prevBundleArray => {
                              prevBundleArray[index].quantity = Number(
                                event?.target?.value
                              );
                              return prevBundleArray;
                            });
                          }}
                          value={
                            bundleArray[index]?.quantity !== 0 &&
                            bundleArray[index]?.quantity
                          }
                        />
                        <TextField
                          key={`unit_price-${index}`}
                          className="input-field"
                          label="Unit Price"
                          name="unit_price"
                          inputProps={{
                            min: 0,
                            type: "number"
                          }}
                          onChange={event => {
                            bundleArrayUpdateField(
                              "unit_price",
                              index,
                              +event.target.value,
                              "bundle"
                            );
                            setBundleArray(prevBundleArray => {
                              prevBundleArray[index].unit_price = Number(
                                event?.target?.value
                              );
                              return prevBundleArray;
                            });
                          }}
                          value={
                            bundleArray[index]?.unit_price !== 0 &&
                            bundleArray[index]?.unit_price
                          }
                        />
                      </div>
                    )}
                    <IconButton
                      className="action-delete-btn"
                      color="primary"
                      onClick={() => {
                        bundleArrayUpdateField(
                          "DELETE_ITEM",
                          index,
                          "",
                          "bundle"
                        );
                        setBundleArray(prevBundleArray => {
                          prevBundleArray.splice(index, 1);
                          return prevBundleArray;
                        });
                        setSelectedBundleProducts(prevBundle => {
                          prevBundle.splice(index, 1);
                          return prevBundle;
                        });
                      }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </div>
                </div>

                {openVoucherProductModal === index && (
                  <AssignProductDialog
                    confirmButtonState="default"
                    hasMore={
                      searchProductsOpts.data?.search.pageInfo.hasNextPage
                    }
                    open={openVoucherProductModal === index}
                    onFetch={searchProducts}
                    onFetchMore={loadMoreProducts}
                    loading={searchProductsOpts.loading}
                    onClose={() => setOpenVoucherProductModal(null)}
                    onSubmit={products => {
                      setSelectedBundleProducts(prevProduct => {
                        if (prevProduct.length >= index + 1) {
                          prevProduct.splice(index, 1, products[0]);
                          return prevProduct;
                        } else {
                          return [...prevProduct, products[0]];
                        }
                      });
                      bundleArrayUpdateField(
                        "sku",
                        index,
                        products[0]?.variants?.[0]?.sku || "",
                        "bundle"
                      );
                      setBundleArray(prevBundleArray => {
                        prevBundleArray[index].sku =
                          products[0]?.variants?.[0]?.sku;
                        return prevBundleArray;
                      });

                      setOpenVoucherProductModal(null);
                    }}
                    products={maybe(() =>
                      searchProductsOpts.data.search.edges
                        .map(edge => edge.node)
                        .filter(suggestedProduct => suggestedProduct.id)
                        .filter(item => item?.isPublished)
                    )}
                    selectedItems={
                      selectedBundleProducts?.[index]
                        ? [selectedBundleProducts?.[index]?.variants?.[0].sku]
                        : []
                    }
                    isMulti={false}
                  />
                )}
              </Fragment>
            );
          })}
        </div>
      )}
    </>
  );
};
