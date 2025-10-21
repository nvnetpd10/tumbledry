import { Card, CardContent, makeStyles } from "@material-ui/core";
import CardTitle from "@saleor/components/CardTitle";
import Money from "@saleor/components/Money";
import Skeleton from "@saleor/components/Skeleton";
import { maybe } from "@saleor/misc";
import { TypedOrderCashbackQuery } from "@saleor/orders/queries";
import { OrderDetails_order } from "@saleor/orders/types/OrderDetails";
// import { TypedPluginsDetailsQuery } from "@saleor/plugins/queries";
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

interface OrderCashbackProps {
  order: OrderDetails_order;
  currency: string;
}

const OrderCashback: React.FC<OrderCashbackProps> = props => {
  const { order, currency } = props;
  const classes = useStyles(props);
  if (maybe(() => order.token) === undefined) {
    return (
      <Card>
        <CardTitle title="Cashback Offered" />
        <CardContent>
          <table className={classes.root}>
            <tbody>
              <tr>
                <td>
                  <FormattedMessage
                    defaultMessage="User will recieve a cashback of"
                    description="order payment"
                  />
                </td>
                <td className={classes.textRight}>
                  <Skeleton />
                </td>
              </tr>
              <tr>
                <td>
                  <FormattedMessage
                    defaultMessage="Credited On"
                    description="order payment"
                  />
                </td>
                <td className={classes.textRight}>
                  <Skeleton />
                </td>
              </tr>
            </tbody>
          </table>
        </CardContent>
      </Card>
    );
  }
  return (
    <TypedOrderCashbackQuery variables={{ orderToken: order.token }}>
      {({ data, loading }) => (
        <Card>
          <CardTitle title="Cashback Offered" />
          <CardContent>
            <table className={classes.root}>
              <tbody>
                <tr>
                  <td>
                    <FormattedMessage
                      defaultMessage="User will recieve a cashback of"
                      description="order payment"
                    />
                  </td>
                  <td className={classes.textRight}>
                    {loading || maybe(() => data.cashback) === undefined ? (
                      <Skeleton />
                    ) : data.cashback ? (
                      <Money
                        money={{
                          amount: parseFloat(data.cashback.amount),
                          currency
                        }}
                      />
                    ) : (
                      <Money
                        money={{
                          amount: 0,
                          currency
                        }}
                      />
                    )}
                  </td>
                </tr>
                <tr>
                  <td>
                    <FormattedMessage
                      defaultMessage="Credited On"
                      description="order payment"
                    />
                  </td>
                  <td className={classes.textRight}>
                    {loading || maybe(() => data.cashback) === undefined ? (
                      <Skeleton />
                    ) : data.cashback && data.cashback.willAddOn ? (
                      new Date(data.cashback.willAddOn).toDateString()
                    ) : (
                      "Not Set"
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}
    </TypedOrderCashbackQuery>
  );
};
OrderCashback.displayName = "OrderCashback";
export default OrderCashback;
