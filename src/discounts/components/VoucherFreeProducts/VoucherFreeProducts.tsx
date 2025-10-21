// import Button from "@material-ui/core/Button";
// import Card from "@material-ui/core/Card";
// import CardContent from "@material-ui/core/CardContent";
// import TextField from "@material-ui/core/TextField";
// import CardSpacer from "@saleor/components/CardSpacer";
// import CardTitle from "@saleor/components/CardTitle";
// import ControlledCheckbox from "@saleor/components/ControlledCheckbox";
// import RadioGroupField from "@saleor/components/RadioGroupField";
// import { ProductsList_list_edges_node } from "@saleor/discounts/types/VoucherList";
import { DiscountErrorFragment } from "@saleor/fragments/types/DiscountErrorFragment";
// import { commonMessages } from "@saleor/intl";
// import { getFormErrors } from "@saleor/utils/errors";
// import getDiscountErrorMessage from "@saleor/utils/errors/discounts";
import React from "react";

// import { FormattedMessage, useIntl } from "react-intl";
// import { generateCode } from "../../../misc";
import { VoucherDetailsPageFormData } from "../VoucherDetailsPage";

interface VoucherFreeProductsProps {
  data: VoucherDetailsPageFormData;
  errors: DiscountErrorFragment[];
  disabled: boolean;
  variant: "create" | "update";
  freeProducts: any;
  onChange: (event: any) => void;
}

const VoucherFreeProducts = ({}: // data,
// disabled,
// errors,
// variant,
// freeProducts,
// onChange
VoucherFreeProductsProps) => (
  // const intl = useIntl();
  // console.log(data);
  <hr />
);
// const qtyError = getFormErrors(["freeProductQty"], errors);
// const skuError = getFormErrors(["freeProductSku"], errors);
// const stepError = getFormErrors(["freeProductStepQuantity"], errors);
// const freeProductChoices = freeProducts?.map((product) => ({
//     label: product?.name,
//     value: product?.variants[0]?.sku
//   }))

// return (
//   <Card>
//     <CardTitle
//       title={intl.formatMessage({
//         defaultMessage: "Add free product",
//         description: "header"
//       })}
//     />
//     <CardContent>
//       <TextField
//         error={!!qtyError.freeProductQty}
//         fullWidth
//         helperText={getDiscountErrorMessage(qtyError.freeProductQty, intl)}
//         name={"freeProductQty" as keyof VoucherDetailsPageFormData}
//         label={intl.formatMessage({
//           defaultMessage: "Qunatity"
//         })}
//         value={data.freeProductQty}
//         onChange={onChange}
//       />
//       <CardSpacer />
//       {Boolean(freeProductChoices) &&
//         <>
//         <FormattedMessage
//           defaultMessage={'Select free product'}/>
//         <CardSpacer />
//         <RadioGroupField
//           choices={freeProductChoices}
//           value={data.freeProductSku}
//           name={"freeProductSku" as keyof VoucherDetailsPageFormData}
//           onChange={onChange}
//         /></>
//       }
//       {Boolean(data.freeProductIsMultiple) &&
//           <TextField
//               error={!!skuError.freeProductSku}
//               fullWidth
//               style={{ marginTop: '8px' }}
//               helperText={getDiscountErrorMessage(stepError.freeProductStepQuantity, intl)}
//               name={"freeProductStepQuantity" as keyof VoucherDetailsPageFormData}
//               label={intl.formatMessage({
//               defaultMessage: "Step Quantity"
//               })}
//               value={data.freeProductStepQuantity}
//               onChange={onChange}
//           />
//       }
//       <ControlledCheckbox
//         checked={data.freeProductIsMultiple}
//         label={intl.formatMessage({
//           defaultMessage: "Free product multiple",
//           description: "free product multiple"
//         })}
//         name={"freeProductIsMultiple" as keyof VoucherDetailsPageFormData}
//         onChange={onChange}
//       />
//     </CardContent>
//   </Card>
// );
export default VoucherFreeProducts;
