import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import CardActions from "@material-ui/core/CardActions";
import CardContent from "@material-ui/core/CardContent";
import { makeStyles } from "@material-ui/core/styles";
import CardTitle from "@saleor/components/CardTitle";
import { Hr } from "@saleor/components/Hr";
import Money, { subtractMoney } from "@saleor/components/Money";
import Skeleton from "@saleor/components/Skeleton";
import StatusLabel from "@saleor/components/StatusLabel";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";
// import PaymentChargeStatusEnum from "../../../types/globalTypes";

import { getMetaDataValue, maybe, transformPaymentStatus } from "../../../misc";
import { OrderAction, OrderStatus } from "../../../types/globalTypes";
import { OrderDetails_order } from "../../types/OrderDetails";

const useStyles = makeStyles(
  theme => ({
    root: {
      ...theme.typography.body1,
      lineHeight: 1.9,
      width: "100%"
    },
    textRight: {
      textAlign: "right"
    },
    totalRow: {
      fontWeight: 600
    }
  }),
  { name: "OrderPayment" }
);

const metadataKeyArray = [
  "coupon_discount",
  "prepaid_discount",
  "cashback_discount",
  "discount",
  "cod_charges",
  "bundle_discount_applied"
];

interface OrderPaymentProps {
  order: OrderDetails_order;
  onCapture: () => void;
  onMarkAsPaid: () => void;
  onRefund: () => void;
  onVoid: () => void;
  currency: string;
}

const OrderPayment: React.FC<OrderPaymentProps> = props => {
  const { order, onCapture, onMarkAsPaid, onRefund, onVoid, currency } = props;
  const classes = useStyles(props);
  const intl = useIntl();

  const canCapture = maybe(() => order.actions, []).includes(
    OrderAction.CAPTURE
  );
  const canVoid = maybe(() => order.actions, []).includes(OrderAction.VOID);
  const canRefund = maybe(() => order.actions, []).includes(OrderAction.REFUND);
  const canMarkAsPaid = maybe(() => order.actions, []).includes(
    OrderAction.MARK_AS_PAID
  );
  const payment = transformPaymentStatus(
    maybe(() => order.paymentStatus),
    intl
  );

  return (
    <Card>
      <CardTitle
        title={
          maybe(() => order.paymentStatus) === undefined ? (
            <Skeleton />
          ) : (
            <StatusLabel label={payment.localized} status={payment.status} />
          )
        }
      />
      <CardContent>
        <table className={classes.root}>
          <tbody>
            <tr>
              <td>
                <FormattedMessage
                  defaultMessage="Subtotal"
                  description="order subtotal price"
                  id="subtotal"
                />
              </td>
              <td>
                {maybe(() => order.lines) === undefined ? (
                  <Skeleton />
                ) : (
                  <FormattedMessage
                    defaultMessage="{quantity} items"
                    description="ordered products"
                    id="ordered_products"
                    values={{
                      quantity: order.lines
                        .map(line => line.quantity)
                        .reduce((curr, prev) => prev + curr, 0)
                    }}
                  />
                )}
              </td>
              <td className={classes.textRight}>
                {maybe(() => order.lines) === undefined ? (
                  <Skeleton />
                ) : (
                  <Money
                    // money={{
                    //   amount: order.lines
                    //     .filter(line => !isFreeProduct(line.variant))
                    //     .map(line => line.unitPrice.gross.amount)
                    //     .reduce((curr, prev) => prev + curr, 0),
                    //   currency: "INR"
                    // }}
                    money={{
                      amount: order.subtotal.gross.amount,
                      currency
                    }}
                  />
                )}
              </td>
            </tr>
            <tr>
              <td>
                <FormattedMessage defaultMessage="Taxes" id="taxes" />
              </td>
              <td>
                {maybe(() => order.total.tax) === undefined ? (
                  <Skeleton />
                ) : order.total.tax.amount > 0 ? (
                  intl.formatMessage({
                    defaultMessage: "VAT included",
                    description: "vat included in order price",
                    id: "vat_included"
                  })
                ) : (
                  intl.formatMessage({
                    defaultMessage: "does not apply",
                    description: "vat not included in order price",
                    id: "orderPaymentVATDoesNotApply"
                  })
                )}
              </td>
              <td className={classes.textRight}>
                {maybe(() => order.total.tax) === undefined ? (
                  <Skeleton />
                ) : (
                  <Money money={{ amount: order.total.tax.amount, currency }} />
                )}
              </td>
            </tr>
            <tr>
              <td>
                <FormattedMessage
                  defaultMessage="Shipping"
                  description="order shipping method name"
                  id="shipping"
                />
              </td>
              <td>
                {maybe(() => order.shippingMethodName) === undefined &&
                maybe(() => order.shippingPrice) === undefined ? (
                  <Skeleton />
                ) : order.shippingMethodName === null ? (
                  intl.formatMessage({
                    defaultMessage: "does not apply",
                    description: "order does not require shipping",
                    id: "orderPaymentShippingDoesNotApply"
                  })
                ) : (
                  order.shippingMethodName
                )}
              </td>
              <td className={classes.textRight}>
                {maybe(() => order.shippingPrice.gross) === undefined ? (
                  <Skeleton />
                ) : (
                  <Money
                    money={{
                      amount: order.shippingPrice.gross.amount,
                      currency
                    }}
                  />
                )}
              </td>
            </tr>

            <tr>
              <td>
                <FormattedMessage
                  defaultMessage="Store Credit Used"
                  description="store credit"
                  id="store_credit"
                />
              </td>
              <td />
              <td className={classes.textRight}>
                {maybe(() => order.metadata) === undefined ? (
                  <Skeleton />
                ) : (
                  <>
                    -
                    <Money
                      money={{
                        amount: parseFloat(
                          getMetaDataValue(
                            maybe(() => order?.metadata, []),
                            metadataKeyArray[2]
                          )
                        ),
                        currency
                      }}
                    />
                  </>
                )}
              </td>
            </tr>

            {/* {order?.discount?.amount > 0 && (
              <tr>
                <td>
                  <FormattedMessage
                    defaultMessage="Discount"
                    description="order discount"
                  />
                </td>
                <td />
                <td className={classes.textRight}>
                  -<Money money={order.discount} />
                </td>
              </tr>
            )} */}

            <tr className={classes.totalRow}>
              <td>
                <FormattedMessage
                  defaultMessage="Total"
                  description="order total price"
                  id="total"
                />
              </td>
              <td />
              <td className={classes.textRight}>
                {maybe(() => order.total.gross) === undefined ? (
                  <Skeleton />
                ) : (
                  <Money
                    money={{ amount: order.total.gross.amount, currency }}
                  />
                )}
              </td>
            </tr>
          </tbody>
        </table>
      </CardContent>
      <Hr />
      <CardContent>
        <table className={classes.root}>
          <tbody>
            <tr>
              <td>
                <FormattedMessage
                  defaultMessage="Coupon Discount"
                  description="coupon discount"
                  id="coupon_discount"
                />
              </td>
              <td>
                {maybe(() => order.voucher) === undefined ? (
                  <Skeleton />
                ) : order.voucher ? (
                  order.voucher.code
                ) : (
                  ""
                )}
              </td>
              <td className={classes.textRight}>
                {maybe(() => order.metadata) === undefined ? (
                  <Skeleton />
                ) : (
                  <>
                    -
                    <Money
                      money={{
                        amount: parseFloat(
                          getMetaDataValue(
                            maybe(() => order?.metadata, []),
                            metadataKeyArray[0]
                          )
                        ),
                        currency
                      }}
                    />
                  </>
                )}
              </td>
            </tr>
            <tr>
              <>
                {maybe(() => order.paymentStatus) === "NOT_CHARGED" ? (
                  <>
                    <td>
                      <FormattedMessage
                        defaultMessage="COD"
                        description="Cash On Delivery"
                        id="cod"
                      />
                    </td>
                    <td />
                    <td className={classes.textRight}>
                      {maybe(() => order.metadata) === undefined ? (
                        <Skeleton />
                      ) : (
                        <>
                          +
                          <Money
                            money={{
                              amount: parseFloat(
                                getMetaDataValue(
                                  maybe(() => order?.metadata, []),
                                  metadataKeyArray[4]
                                )
                              ),
                              currency
                            }}
                          />
                        </>
                      )}
                    </td>
                  </>
                ) : (
                  <>
                    <td>
                      <FormattedMessage
                        defaultMessage="PrePaid Discount"
                        description="PrePaid Discount"
                        id="prepaid_discount"
                      />
                    </td>
                    <td />
                    <td className={classes.textRight}>
                      {maybe(() => order.metadata) === undefined ? (
                        <Skeleton />
                      ) : (
                        <>
                          -
                          <Money
                            money={{
                              amount: parseFloat(
                                getMetaDataValue(
                                  maybe(() => order?.metadata, []),
                                  metadataKeyArray[1]
                                )
                              ),
                              currency
                            }}
                          />
                        </>
                      )}
                    </td>
                  </>
                )}
              </>
            </tr>
            <tr>
              <td>
                <FormattedMessage
                  defaultMessage="Bundle Discount"
                  description="bundle discount"
                  id="bundle_discount"
                />
              </td>
              <td />
              <td className={classes.textRight}>
                {maybe(() => order.metadata) === undefined ? (
                  <Skeleton />
                ) : (
                  <>
                    -
                    <Money
                      money={{
                        amount: parseFloat(
                          getMetaDataValue(
                            maybe(() => order?.privateMetadata, []),
                            metadataKeyArray[5]
                          )
                        ),
                        currency
                      }}
                    />
                  </>
                )}
              </td>
            </tr>
            <tr className={classes.totalRow}>
              {maybe(() => order.paymentStatus) !== "NOT_CHARGED" && (
                <>
                  <td>
                    <FormattedMessage
                      defaultMessage="Total Discount"
                      description="total_discount"
                      id="total_discount"
                    />
                  </td>
                  <td />
                  <td className={classes.textRight}>
                    {maybe(() => order.metadata) === undefined ? (
                      <Skeleton />
                    ) : (
                      <>
                        -
                        <Money
                          money={{
                            amount: parseFloat(
                              getMetaDataValue(
                                maybe(() => order?.metadata, []),
                                metadataKeyArray[3]
                              )
                            ),
                            currency
                          }}
                        />
                      </>
                    )}
                  </td>
                </>
              )}
            </tr>
          </tbody>
        </table>
      </CardContent>
      <Hr />
      <CardContent>
        <table className={classes.root}>
          <tbody>
            <tr>
              <td>
                <FormattedMessage
                  defaultMessage="Preauthorized amount"
                  description="order payment"
                  id="preauthorized_payment"
                />
              </td>
              <td className={classes.textRight}>
                {maybe(() => order.totalAuthorized.amount) === undefined ? (
                  <Skeleton />
                ) : (
                  <Money
                    money={{ amount: order.totalAuthorized?.amount, currency }}
                  />
                )}
              </td>
            </tr>
            <tr>
              <td>
                <FormattedMessage
                  defaultMessage="Captured amount"
                  description="order payment"
                  id="captured_amount"
                />
              </td>
              <td className={classes.textRight}>
                {maybe(() => order?.totalCaptured?.amount) === undefined ? (
                  <Skeleton />
                ) : (
                  <Money
                    money={{ amount: order?.totalCaptured?.amount, currency }}
                  />
                )}
              </td>
            </tr>
            <tr className={classes.totalRow}>
              <td>
                <FormattedMessage
                  defaultMessage="Outstanding Balance"
                  description="order payment"
                  id="outstanding_balance"
                />
              </td>
              <td className={classes.textRight}>
                {maybe(
                  () => order.total.gross.amount && order?.totalCaptured?.amount
                ) === undefined ? (
                  <Skeleton />
                ) : (
                  <Money
                    money={subtractMoney(
                      { amount: order?.totalCaptured, currency },
                      { amount: order?.total.gross, currency }
                    )}
                  />
                )}
              </td>
            </tr>
          </tbody>
        </table>
      </CardContent>
      {maybe(() => order.status) !== OrderStatus.CANCELED &&
        (canCapture || canRefund || canVoid || canMarkAsPaid) && (
          <>
            <Hr />
            <CardActions>
              {canCapture && (
                <Button color="primary" variant="text" onClick={onCapture}>
                  <FormattedMessage
                    defaultMessage="Capture"
                    description="capture payment, button"
                    id="capture_button"
                  />
                </Button>
              )}
              {canRefund && (
                <Button color="primary" variant="text" onClick={onRefund}>
                  <FormattedMessage
                    defaultMessage="Refund"
                    description="button"
                    id="refund"
                  />
                </Button>
              )}
              {canVoid && (
                <Button color="primary" variant="text" onClick={onVoid}>
                  <FormattedMessage
                    defaultMessage="Void"
                    description="void payment, button"
                    id="void_button"
                  />
                </Button>
              )}
              {canMarkAsPaid && (
                <Button color="primary" variant="text" onClick={onMarkAsPaid}>
                  <FormattedMessage
                    defaultMessage="Mark as paid"
                    description="order, button"
                    id="mark_button"
                  />
                </Button>
              )}
            </CardActions>
          </>
        )}
    </Card>
  );
};
OrderPayment.displayName = "OrderPayment";
export default OrderPayment;
