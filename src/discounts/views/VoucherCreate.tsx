import { useMutation } from "@apollo/react-hooks";
import { WindowTitle } from "@saleor/components/WindowTitle";
import useNavigator from "@saleor/hooks/useNavigator";
import useNotifier from "@saleor/hooks/useNotifier";
import useShop from "@saleor/hooks/useShop";
import { sectionNames } from "@saleor/intl";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import gql from "graphql-tag";
import { toNumber } from "lodash";
import React, { useState } from "react";
import { useIntl } from "react-intl";

import { maybe } from "../../misc";
// import {
//   DiscountValueTypeEnum,
//   VoucherActionTypesEnum,
//   VoucherTypeEnum
// } from "../../types/globalTypes";
import VoucherCreatePage from "../components/VoucherCreatePage";
import { TypedVoucherCreate } from "../mutations";
// import { RequirementsPicker } from "../types";
import { VoucherRuleCreate } from "../types/VoucherCreate";
import {
  voucherListUrl,
  voucherUrl,
  VoucherUrlDialog,
  VoucherUrlQueryParams
} from "../urls";
import { validateActionFields } from "./helpers/validateActionJson";
import { validateConditionFields } from "./helpers/validateConditionJson";

export interface IVoucherDetailsProps {
  params: VoucherUrlQueryParams;
}

export const VoucherDetails: React.FC<IVoucherDetailsProps> = ({ params }) => {
  const navigate = useNavigator();
  const notify = useNotifier();
  const shop = useShop();
  const intl = useIntl();
  const [code, setCode] = useState("");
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

  const [openModal, closeModal] = createDialogActionHandlers<
    VoucherUrlDialog,
    VoucherUrlQueryParams
  >(navigate, params => voucherUrl("add", params), params);

  const [voucherCreate, { data }] = useMutation(createVoucher);

  // console.log(data);

  if (
    data &&
    data.voucherRuleLinkCreate?.voucherErrors?.length === 0 &&
    !checkedData
  ) {
    notify({
      status: "success",
      text: intl.formatMessage({
        defaultMessage: "Successfully created voucher"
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
        defaultMessage: "Something went wrong. Try again later!"
      })
    });
    setCheckedData(true);
  }

  const handleVoucherCreate = (data: VoucherRuleCreate) => {
    if (code) {
      if (data.voucherRuleCreate.voucherErrors.length === 0) {
        voucherCreate({
          variables: {
            input: {
              rule: data.voucherRuleCreate.voucherRule.id,
              code
            }
          }
        });
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Something went wrong. Try again later!"
          })
        });
      }
    } else {
      if (data.voucherRuleCreate.voucherErrors.length === 0) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Successfully created voucher"
          })
        });
        const _ruleId = data.voucherRuleCreate?.voucherRule?.id;
        if (_ruleId) {
          navigate(voucherUrl(_ruleId));
        }
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Something went wrong. Try again later!"
          })
        });
      }
    }
  };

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
    <TypedVoucherCreate onCompleted={handleVoucherCreate}>
      {(voucherCreate, voucherCreateOpts) => (
        <>
          <WindowTitle title={intl.formatMessage(sectionNames.vouchers)} />
          <VoucherCreatePage
            openModal={openModal}
            closeModal={closeModal}
            params={params}
            defaultCurrency={maybe(() => shop.defaultCurrency)}
            disabled={voucherCreateOpts.loading}
            errors={
              voucherCreateOpts.data?.voucherRuleCreate.voucherErrors || []
            }
            onBack={() => navigate(voucherListUrl())}
            onSubmit={
              formData => {
                const actionError =
                  validateActionFields(formData) ||
                  validateConditionFields(formData);
                if (actionError) {
                  notifyError(actionError);
                  return;
                }
                if (formData.code.length === 0 && !formData.isDefaultCoupon) {
                  notifyError("Coupon code is required");
                  return;
                }
                if (formData.ruleName.length === 0) {
                  notifyError("Rule name is required");
                  return;
                }
                if (
                  formData.actionJson.length === 0 ||
                  !isValidJson(formData.actionJson)
                ) {
                  notifyError("Action JSON is not valid");
                  return;
                }
                if (
                  formData.conditionJson.length === 0 ||
                  !isValidJson(formData.conditionJson)
                ) {
                  notifyError("Condition JSON is not valid");
                  return;
                }
                if (
                  formData.startDate.length === 0 ||
                  formData.startTime.length === 0
                ) {
                  notifyError("Select start date and time");
                  return;
                }
                if (
                  formData.hasEndDate &&
                  (formData.startDate.length === 0 ||
                    formData.startTime.length === 0)
                ) {
                  notifyError("Select end date and time");
                  return;
                }
                if (formData.isDefaultCoupon) {
                  setCode(undefined);
                } else {
                  setCode(formData.code);
                }
                const vi = {
                  name: formData.ruleName,
                  slug: formData.ruleName.replace(" ", "-"),
                  description: formData.ruleDescription,
                  action: formData.actionJson,
                  condition: formData.conditionJson,
                  isDefault: formData.isDefaultCoupon,
                  isEnabled: formData.isEnabled,
                  usePerCustomer:
                    formData.usePerCustomer.length === 0
                      ? null
                      : toNumber(formData.usePerCustomer),
                  maxUsage:
                    formData.maxUsage.length === 0
                      ? null
                      : toNumber(formData.maxUsage),
                  startDate: converDateAndTimeToIsoString(
                    formData.startDate,
                    formData.startTime
                  ),
                  endDate: formData.hasEndDate
                    ? converDateAndTimeToIsoString(
                        formData.endDate,
                        formData.endTime
                      )
                    : null
                };
                voucherCreate({
                  variables: {
                    input: vi
                  }
                });
                // console.log(formData)
                // let action = {};
                // if(formData.actionType === VoucherActionTypesEnum.ADD_DISCOUNT){
                //   const dis = formData.discountType === DiscountValueTypeEnum.FIXED ? {
                //     "fixed_amt": formData.value
                //   } : {
                //     "percent": formData.value
                //   }
                //   action = {
                //     'act': {
                //       'add_discount_to_checkout': dis
                //     }
                //   }
                // } else {
                //   let pro = {}
                //   if(formData.freeProductIsMultiple){
                //     pro = {
                //       qty: formData.freeProductQty,
                //       sku: formData.freeProductSku,
                //       is_multiple: formData.freeProductIsMultiple,
                //       step_qty: formData.freeProductStepQuantity
                //     }
                //   } else {
                //     pro = {
                //       qty: formData.freeProductQty,
                //       sku: formData.freeProductSku,
                //     }
                //   }
                //   action = {
                //     'act': {
                //       'add_sku_to_checkout': [ pro ]
                //     }
                //   }
                // }
                // // console.log(action);
                // const con = {
                //   valid_on_skus: formData.validSku.split(','),
                //   total_items_count: undefined,
                //   total_checkout_amount: undefined
                // }
                // if(formData.countOfItemsEnabled){
                //   con.total_items_count = {
                //     min: formData.minCount
                //   }
                // }
                // if(formData.checkoutTotalEnabled){
                //   con.total_checkout_amount = {
                //     min: formData.minAmount,
                //     max: formData.maxAmount
                //   }
                // }
                // const condition = {
                //   action: [ 'act' ],
                //   condition: [{
                //     'condition': con
                //   }],
                //   combinator: true,
                //   logic_code: "and"
                // }
                // console.log(condition);
              }
              // voucherCreate({
              //   variables: {
              //     input: {
              //       applyOncePerCustomer: formData.applyOncePerCustomer,
              //       applyOncePerOrder: formData.applyOncePerOrder,
              //       code: formData.code,
              //       discountValue:
              //         formData.discountType.toString() === "SHIPPING"
              //           ? 100
              //           : decimal(formData.value),
              //       discountValueType:
              //         formData.discountType.toString() === "SHIPPING"
              //           ? DiscountValueTypeEnum.PERCENTAGE
              //           : formData.discountType,
              //       endDate: formData.hasEndDate
              //         ? joinDateTime(formData.endDate, formData.endTime)
              //         : null,
              //       minAmountSpent:
              //         formData.requirementsPicker !== RequirementsPicker.ORDER
              //           ? 0
              //           : parseFloat(formData.minSpent),
              //       minCheckoutItemsQuantity:
              //         formData.requirementsPicker !== RequirementsPicker.ITEM
              //           ? 0
              //           : parseFloat(formData.minCheckoutItemsQuantity),
              //       startDate: joinDateTime(
              //         formData.startDate,
              //         formData.startTime
              //       ),
              //       type:
              //         formData.discountType.toString() === "SHIPPING"
              //           ? VoucherTypeEnum.ENTIRE_ORDER
              //           : formData.type,
              //       usageLimit: formData.hasUsageLimit
              //         ? parseInt(formData.usageLimit, 10)
              //         : null
              //     }
              //   }
              // })
            }
            saveButtonBarState={voucherCreateOpts.status}
          />
        </>
      )}
    </TypedVoucherCreate>
  );
};
export default VoucherDetails;
