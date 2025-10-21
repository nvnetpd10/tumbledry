import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import CardTitle from "@saleor/components/CardTitle";
import { IS_B2B } from "@saleor/config";
import { MetadataInput } from "@saleor/types/globalTypes";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { CardSpacer } from "@saleor/components/CardSpacer";
import { getMetaDataValue, maybe, parseJson } from "../../../misc";
import { OrderDetails_order } from "../../types/OrderDetails";
import B2BOrderDetails from "../B2BOrderDetails";
import DraftPaymentDetails from "../DraftPaymentDetail/DraftPaymentDetail";
import OrderDraftDetailsProducts, {
  FormData as OrderDraftDetailsProductsFormData
} from "../OrderDraftDetailsProducts";
import OrderDraftDetailsSummary from "../OrderDraftDetailsSummary/OrderDraftDetailsSummary";
import Typography from "@material-ui/core/Typography";

interface DeliveryTagsOrderDraftDetailsProps {
  order: OrderDetails_order;
  onOrderLineAdd: () => void;
  recall: any;
  onOrderLineChange: (
    id: string,
    data: OrderDraftDetailsProductsFormData
  ) => void;
  onOrderLineRemove: (id: string) => void;
  onShippingMethodEdit: () => void;
  onAddDiscount: () => void;
  onPincodeAdd: () => void;
  onDeliveryScheduleAdd: () => void;
  metadata: MetadataInput[];
  setMetadata: React.Dispatch<React.SetStateAction<MetadataInput[]>>;
  paymentId: any;
  setPaymentId: any;
  disabled: boolean;
  checkPrepaid: boolean;
  setCheckPrepaid: any;
  prepaidDiscount: any;
  checkCod: boolean;
  setCheckCod: any;
  CODCharge: string;
  deliveryInfo: any;
  walletBalance: number;
  recallWallet: () => void;
  checkWallet: any;
  setCheckWallet: any;
  walletDiscount: any;
}

const DeliveryTagsOrderDraftDetails: React.FC<DeliveryTagsOrderDraftDetailsProps> = ({
  order,
  recall,
  onOrderLineAdd,
  onOrderLineChange,
  onOrderLineRemove,
  onShippingMethodEdit,
  metadata,
  onAddDiscount,
  setMetadata,
  onPincodeAdd,
  onDeliveryScheduleAdd,
  setPaymentId,
  paymentId,
  disabled,
  checkPrepaid,
  setCheckPrepaid,
  prepaidDiscount,
  checkCod,
  setCheckCod,
  CODCharge,
  walletBalance,
  recallWallet,
  checkWallet,
  setCheckWallet,
  walletDiscount,
  deliveryInfo
}) => {
  const intl = useIntl();
  const orderPincode = order?.metadata && getMetaDataValue(order?.metadata, "pincode") && parseJson(getMetaDataValue(order?.metadata, "pincode"));



  return (
    <>
      <Card>
        <CardTitle
          title={intl.formatMessage({
            defaultMessage: "Order Details",
            description: "section header",
            id: "order-details"
          })}
          toolbar={orderPincode ?
            <>
              <Button color="primary" variant="text" onClick={onPincodeAdd}>
                <FormattedMessage
                  defaultMessage={orderPincode}
                  description="button"
                  id="update-order-pincode"
                />
              </Button>
              <Button color="primary" variant="text" onClick={onOrderLineAdd}>
                <FormattedMessage
                  defaultMessage="Add products"
                  description="button"
                  id="add-products"
                />
              </Button>
            </>
            : <Button color="primary" variant="text" onClick={onPincodeAdd}>
              <FormattedMessage
                defaultMessage="Add Pincode"
                description="button"
                id="add-order-pincode"
              />
            </Button>
          }

        />
        <OrderDraftDetailsProducts
          lines={maybe(() => order.lines)}
          onOrderLineChange={onOrderLineChange}
          onOrderLineRemove={onOrderLineRemove}
          setMetadata={(newVal: MetadataInput) =>
            setMetadata(prev => [
              ...prev.filter(meta => meta.key !== "orderRate"),
              newVal
            ])
          }
          checkPrepaid={checkPrepaid}
          recall={recall}
          order={order}
        />
        {orderPincode && order?.lines?.length > 0 ? <>
          <CardContent>
            <Button color="primary" variant="text" onClick={onDeliveryScheduleAdd}>
              <FormattedMessage
                defaultMessage="Select Delivery Date"
                description="button"
                id="select-delivery-date"
              />
            </Button>
          </CardContent>
        </> : <></>}
        {IS_B2B && (
          <>
            <B2BOrderDetails
              metadata={metadata}
              setMetadata={(newVal: MetadataInput) =>
                setMetadata(prev => [...prev, newVal])
              }
            />
          </>
        )}

        {/* Details inapplicable for b2b */}
        {!IS_B2B && maybe(() => order.lines.length) !== 0 && (
          <CardContent>
            <OrderDraftDetailsSummary
              order={order}
              onShippingMethodEdit={onShippingMethodEdit}
              onAddDiscount={onAddDiscount}
              recall={recall}
              setPaymentId={setPaymentId}
              paymentId={paymentId}
              disabled={disabled}
              checkPrepaid={checkPrepaid}
              setCheckPrepaid={setCheckPrepaid}
              prepaidDiscount={prepaidDiscount}
              checkCod={checkCod}
              setCheckCod={setCheckCod}
              CODCharge={CODCharge}
              walletBalance={walletBalance}
              recallWallet={recallWallet}
              checkWallet={checkWallet}
              setCheckWallet={setCheckWallet}
              walletDiscount={walletDiscount}
            />
          </CardContent>
        )}


      </Card>
      <CardSpacer />
      {checkPrepaid && <DraftPaymentDetails paymentId={paymentId} />}
    </>
  );
};
DeliveryTagsOrderDraftDetails.displayName = "DeliveryTagsOrderDraftDetails";
export default DeliveryTagsOrderDraftDetails;
