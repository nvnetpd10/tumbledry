import { VoucherDetailsPageFormData } from "@saleor/discounts/components/VoucherDetailsPage";
import { maybe } from "@saleor/misc";

export const getSkuFromAction = (formData: VoucherDetailsPageFormData) => {
  let sku;
  const conditionJson = maybe(() => JSON.parse(formData.actionJson), {});
  const rule_name = maybe(() => Object.keys(conditionJson)[0], "");
  const action_name = maybe(() => Object.keys(conditionJson[rule_name])[0], "");
  try {
    sku = maybe(() => conditionJson[rule_name]?.[action_name]?.[0]?.sku, "");
  } catch (error) {
    console.error(error);
  }

  return sku;
};
