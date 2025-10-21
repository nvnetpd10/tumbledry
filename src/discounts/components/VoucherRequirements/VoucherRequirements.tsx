// import Card from "@material-ui/core/Card";
// import CardContent from "@material-ui/core/CardContent";
// import TextField from "@material-ui/core/TextField";
// import CardSpacer from "@saleor/components/CardSpacer";
// import CardTitle from "@saleor/components/CardTitle";
// import ControlledCheckbox from "@saleor/components/ControlledCheckbox";
// import { FormSpacer } from "@saleor/components/FormSpacer";
// import Grid from "@saleor/components/Grid";
// import RadioGroupField from "@saleor/components/RadioGroupField";
// import { RequirementsPicker } from "@saleor/discounts/types";
// import { ProductsList_list_edges_node } from "@saleor/discounts/types/VoucherList";
import { DiscountErrorFragment } from "@saleor/fragments/types/DiscountErrorFragment";
// import { getFormErrors } from "@saleor/utils/errors";
// import getDiscountErrorMessage from "@saleor/utils/errors/discounts";
import React from "react";

// import { FormattedMessage, useIntl } from "react-intl";
import { VoucherDetailsPageFormData } from "../VoucherDetailsPage";

interface VoucherRequirementsProps {
  data: VoucherDetailsPageFormData;
  defaultCurrency: string;
  disabled: boolean;
  errors: DiscountErrorFragment[];
  products: any;
  add: (str) => void;
  remove: (str) => void;
  onChange: (event: React.ChangeEvent<any>) => void;
}

const VoucherRequirements = ({}: // data,
// disabled,
// errors,
// onChange,
// products,
// add,
// remove
VoucherRequirementsProps) => <hr />;
// const intl = useIntl();
// const [ selectedSkus, setSelectedSkus ] = useState([]);
// const formErrors = getFormErrors(
//   ["minSpent", "minCheckoutItemsQuantity", "validSku", "minCount", "maxCount", "minAmount", "maxAmount"],
//   errors
// );
// const minimalOrderValueText = intl.formatMessage({
//   defaultMessage: "Minimal order value",
//   description: "voucher requirement"
// });
// const minimalQuantityText = intl.formatMessage({
//   defaultMessage: "Minimum quantity of items",
//   description: "voucher requirement"
// });

// const requirementsPickerChoices = [
//   {
//     label: intl.formatMessage({
//       defaultMessage: "None",
//       description: "voucher has no requirements"
//     }),
//     value: RequirementsPicker.NONE
//   },
//   {
//     label: minimalOrderValueText,
//     value: RequirementsPicker.ORDER
//   },
//   {
//     label: minimalQuantityText,
//     value: RequirementsPicker.ITEM
//   }
// ];

// return (
//   <Card>
//     <CardTitle
//       title={intl.formatMessage({
//         defaultMessage: "Requirements",
//         description: "voucher requirements, header"
//       })}
//     />
//     <CardContent>
//       <FormattedMessage
//         defaultMessage={'Select Products'}
//         description={'select products title'} />
//       <CardSpacer />
//       {products?.map((product, index) =>
//         // console.log(selectedSkus.includes(product?.variants[0]?.sku))
//          (
//           <>
//             <ControlledCheckbox
//               key={index}
//               name={product?.name}
//               label={product?.name}
//               checked={selectedSkus.includes(product?.variants[0]?.sku)}
//               onChange={(val)=>{
//                 if(val.target.value){
//                   add(product?.variants[0]?.sku)
//                   const skus = selectedSkus;
//                   skus.push(product?.variants[0]?.sku)
//                   setSelectedSkus(skus)
//                 } else {
//                   remove(product?.variants[0]?.sku)
//                   const skus = selectedSkus;
//                   skus.filter((s) => s !== product?.variants[0]?.sku);
//                   setSelectedSkus(skus)
//                 }
//               }}/>
//           </>
//         )
//       )}
//       <TextField
//         error={!!formErrors.validSku}
//         fullWidth
//         style={{ marginBottom: '8px' }}
//         helperText={getDiscountErrorMessage(formErrors.validSku, intl)}
//         name={"validSku" as keyof VoucherDetailsPageFormData}
//         label={intl.formatMessage({
//           defaultMessage: "Valid on SKUs(separate by comma)"
//         })}
//         value={data.validSku}
//         onChange={onChange}
//       />
//       <ControlledCheckbox
//         checked={data.countOfItemsEnabled}
//         label={intl.formatMessage({
//           defaultMessage: "Count of items in checkout",
//           description: "count of items"
//         })}
//         name={"countOfItemsEnabled" as keyof VoucherDetailsPageFormData}
//         onChange={onChange}
//       />
//       <Grid variant="uniform">
//         <TextField
//           disabled={!data.countOfItemsEnabled}
//           error={!!formErrors.minCount}
//           fullWidth
//           style={{ marginBottom: '8px' }}
//           helperText={getDiscountErrorMessage(formErrors.minCount, intl)}
//           name={"minCount" as keyof VoucherDetailsPageFormData}
//           label={intl.formatMessage({
//             defaultMessage: "Min. Qty."
//           })}
//           value={data.minCount}
//           onChange={onChange}
//         />
//         {/* <TextField
//           disabled={!data.countOfItemsEnabled}
//           error={!!formErrors.maxCount}
//           fullWidth
//           style={{ marginBottom: '8px' }}
//           helperText={getDiscountErrorMessage(formErrors.maxCount, intl)}
//           name={"maxCount" as keyof VoucherDetailsPageFormData}
//           label={intl.formatMessage({
//             defaultMessage: "Max. Qty."
//           })}
//           value={data.maxCount}
//           onChange={onChange}
//         /> */}
//       </Grid>
//       <ControlledCheckbox
//         checked={data.checkoutTotalEnabled}
//         label={intl.formatMessage({
//           defaultMessage: "Checkout total",
//           description: "checkout total"
//         })}
//         name={"checkoutTotalEnabled" as keyof VoucherDetailsPageFormData}
//         onChange={onChange}
//       />
//       <Grid variant="uniform">
//         <TextField
//           disabled={!data.checkoutTotalEnabled}
//           error={!!formErrors.maxAmount}
//           fullWidth
//           style={{ marginBottom: '8px' }}
//           helperText={getDiscountErrorMessage(formErrors.minAmount, intl)}
//           name={"minAmount" as keyof VoucherDetailsPageFormData}
//           label={intl.formatMessage({
//             defaultMessage: "Min. amount"
//           })}
//           value={data.minAmount}
//           onChange={onChange}
//         />
//         <TextField
//           disabled={!data.checkoutTotalEnabled}
//           error={!!formErrors.minAmount}
//           fullWidth
//           style={{ marginBottom: '8px' }}
//           helperText={getDiscountErrorMessage(formErrors.maxAmount, intl)}
//           name={"maxAmount" as keyof VoucherDetailsPageFormData}
//           label={intl.formatMessage({
//             defaultMessage: "Max. amount"
//           })}
//           value={data.maxAmount}
//           onChange={onChange}
//         />
//       </Grid>
//     </CardContent>
//   </Card>
// );
// };
export default VoucherRequirements;
