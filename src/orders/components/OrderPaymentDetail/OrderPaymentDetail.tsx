import { Card, CardContent, makeStyles } from "@material-ui/core";
import CardTitle from "@saleor/components/CardTitle";
import Money from "@saleor/components/Money";
import Skeleton from "@saleor/components/Skeleton";
import { OrderDetails_order } from "@saleor/orders/types/OrderDetails";
import React from "react";
import { FormattedMessage } from "react-intl";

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

interface OrderPaymentDetailsProps {
  order: OrderDetails_order;
  currency: string;
}

const OrderPaymentDetails: React.FC<OrderPaymentDetailsProps> = props => {
  const {
    order: { payments },
    currency
  } = props;
  const classes = useStyles(props);
  const paymentDetail = payments?.length > 0 && payments[payments.length - 1];
  const { transactions, gateway, token: paymentToken } = paymentDetail;
  const transactionDetail =
    transactions?.length > 0 && transactions[transactions.length - 1];
  const { amount, created, token: transactionToken } = transactionDetail;
  const gateWayType = gateway && gateway.split(".")[2];
  return (
    <Card>
      <CardTitle title="Transaction Detail" />
      <CardContent>
        <table className={classes.root}>
          <tbody>
            <tr>
              <td>
                <FormattedMessage
                  defaultMessage="Gateway"
                  description="payment gateway"
                />
              </td>
              <td className={classes.textRight}>
                {gateWayType ? (
                  gateWayType.toLowerCase() === "dummy" ? (
                    "COD"
                  ) : (
                    gateWayType.toUpperCase()
                  )
                ) : (
                  <Skeleton />
                )}
              </td>
            </tr>
            <tr>
              <td>
                <FormattedMessage
                  defaultMessage="Payment Token"
                  description="payment-token"
                />
              </td>
              <td className={classes.textRight}>
                {paymentToken ? paymentToken : <Skeleton />}
              </td>
            </tr>
            <tr>
              <td>
                <FormattedMessage
                  defaultMessage="Transaction Token"
                  description="transaction-token"
                />
              </td>
              <td className={classes.textRight}>
                {transactionToken ? transactionToken : <Skeleton />}
              </td>
            </tr>
            <tr>
              <td>
                <FormattedMessage
                  defaultMessage="Created"
                  description="created-token"
                />
              </td>
              <td className={classes.textRight}>
                {created ? new Date(created).toLocaleString() : <Skeleton />}
              </td>
            </tr>
            <tr>
              <td>
                <FormattedMessage
                  defaultMessage="Amount"
                  description="amount"
                />
              </td>
              <td className={classes.textRight}>
                {amount?.amount ? (
                  <Money
                    money={{
                      amount: amount.amount,
                      currency
                    }}
                  />
                ) : (
                  <Skeleton />
                )}
              </td>
            </tr>
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
};
OrderPaymentDetails.displayName = "OrderPaymentDetails";
export default OrderPaymentDetails;
