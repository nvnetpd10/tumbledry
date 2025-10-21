import { Card, CardContent, makeStyles } from "@material-ui/core";
import CardTitle from "@saleor/components/CardTitle";
import Skeleton from "@saleor/components/Skeleton";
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
    }
  }),
  { name: "DraftPayment" }
);

interface DraftPaymentDetailsProps {
  paymentId: string;
}

const DraftPaymentDetails: React.FC<DraftPaymentDetailsProps> = props => {
  const { paymentId } = props;
  const classes = useStyles(props);
  return (
    <Card>
      <CardTitle title="Transaction Detail" />
      <CardContent>
        <table className={classes.root}>
          <tbody>
            <tr>
              <td>
                <FormattedMessage
                  defaultMessage="Payment ID"
                  description="payment id"
                  id="payment_id"
                />
              </td>
              <td className={classes.textRight}>
                {paymentId ? paymentId : <Skeleton />}
              </td>
            </tr>
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
};
DraftPaymentDetails.displayName = "DraftPaymentDetails";
export default DraftPaymentDetails;
