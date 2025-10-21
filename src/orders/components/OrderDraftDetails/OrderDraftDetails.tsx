import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import CardTitle from "@saleor/components/CardTitle";
import { IS_B2B } from "@saleor/config";
import { MetadataInput } from "@saleor/types/globalTypes";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { CardSpacer } from "@saleor/components/CardSpacer";
import { maybe } from "../../../misc";
import { OrderDetails_order } from "../../types/OrderDetails";
import B2BOrderDetails from "../B2BOrderDetails";
import DraftPaymentDetails from "../DraftPaymentDetail/DraftPaymentDetail";
import OrderDraftDetailsProducts, {
  FormData as OrderDraftDetailsProductsFormData
} from "../OrderDraftDetailsProducts";
import OrderDraftDetailsSummary from "../OrderDraftDetailsSummary/OrderDraftDetailsSummary";

interface OrderDraftDetailsProps {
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
}

const OrderDraftDetails: React.FC<OrderDraftDetailsProps> = ({
  order,
  recall,
  onOrderLineAdd,
  onOrderLineChange,
  onOrderLineRemove,
  onShippingMethodEdit,
  metadata,
  onAddDiscount,
  setMetadata,
  setPaymentId,
  paymentId,
  disabled,
  checkPrepaid,
  setCheckPrepaid,
  prepaidDiscount,
  checkCod,
  setCheckCod,
  CODCharge
}) => {
  const intl = useIntl();

  return (
    <>
      <Card>
        <CardTitle
          title={intl.formatMessage({
            defaultMessage: "Order Details",
            description: "section header",
            id: "order-details"
          })}
          toolbar={
            <Button color="primary" variant="text" onClick={onOrderLineAdd}>
              <FormattedMessage
                defaultMessage="Add products"
                description="button"
                id="add-products"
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
            />
          </CardContent>
        )}
      </Card>
      <CardSpacer />
      {checkPrepaid && <DraftPaymentDetails paymentId={paymentId} />}
    </>
  );
};
OrderDraftDetails.displayName = "OrderDraftDetails";
export default OrderDraftDetails;
