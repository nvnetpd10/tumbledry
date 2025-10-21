import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import React, { useEffect } from "react";
import SVG from "react-inlinesvg";
import { useIntl } from "react-intl";
import { FormattedMessage } from "react-intl";
import { makeStyles } from "@material-ui/core/styles";
import CardTitle from "@saleor/components/CardTitle";
import Skeleton from "@saleor/components/Skeleton";
import { maybe } from "@saleor/misc";

export interface DeliveryInfoCardProps {
  data: {
    deliveryPincode?: string;
    day?: string;
    date?: string;
    slotTime?: string;
    normalProductIds?: string[];
    expressProductIds?: string[];
  }
}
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
      addDiscount: {
        textDecoration: "underline",
        cursor: "pointer",
        "&:hover": {
          textDecoration: "none"
        }
      },
      checkBoxContainer: {
        display: "flex",
        flexDirection: "column"
      },
      textInput: {
        margin: "8px 0"
      }
    }),
    { name: "DeliveryInfoCard" }
  );

const DeliveryInfoCard: React.FC<DeliveryInfoCardProps> = (props) => {

    const {
        data,
      } = props;
  const intl = useIntl();
  const classes = useStyles(props);


  return (
    <Card
      data-test="DeliveryInfoCard"
      id="DeliveryInfoCard"
    >
      <CardTitle
        title={
            intl.formatMessage({
                defaultMessage: "Delivery Info",
                description: "header"
              })
        }
      />
      {data === undefined ? (
        <CardContent>
          <Skeleton />
        </CardContent>
      ) : (
        <>
          <CardContent className={classes.content}>
          <table className={classes.root}>
            <tbody>
            <tr>
          {maybe(() => data?.deliveryPincode) ? (
            <>
              <td>
                <FormattedMessage
                  defaultMessage="Delivery Pincode"
                  description="subtotal price or an order"
                  id="delivery-pincode-heading"
                />
              </td>
              <td className={classes.textRight}>
              <FormattedMessage
                  defaultMessage={data?.deliveryPincode}
                  description="delivery Pincode"
                  id="delivery-pincode"
                />
              </td>
            </>
          ) : (
            <></>
          )}
        </tr>
        <tr>
          {maybe(() => data?.date) ? (
            <>
              <td>
                <FormattedMessage
                  defaultMessage="Delivery Date"
                  description="subtotal price or an order"
                  id="delivery-pincode-heading"
                />
              </td>
              <td className={classes.textRight}>
              <FormattedMessage
                  defaultMessage={data?.date}
                  description="delivery Date"
                  id="delivery-pincode"
                />
              </td>
            </>
          ) : (
            <></>
          )}
        </tr>
        <tr>
          {maybe(() => data?.day) ? (
            <>
              <td>
                <FormattedMessage
                  defaultMessage="Delivery Day"
                  description="subtotal price or an order"
                  id="delivery-pincode-heading"
                />
              </td>
              <td className={classes.textRight}>
              <FormattedMessage
                  defaultMessage={data?.day}
                  description="delivery Date"
                  id="delivery-pincode"
                />
              </td>
            </>
          ) : (
            <></>
          )}
        </tr>
        <tr>
          {maybe(() => data?.expressProductIds?.length > 0) ? (
            <>
              <td>
                <FormattedMessage
                  defaultMessage="Express Delivery Products"
                  description="subtotal price or an order"
                  id="delivery-pincode-heading"
                />
              </td>
              <td className={classes.textRight}>
                {data?.expressProductIds?.map((SKUs) => <div>{SKUs}</div>)}
              </td>
            </>
          ) : (
            <></>
          )}
        </tr>
        <tr>
          {maybe(() => data?.normalProductIds?.length > 0) ? (
            <>
              <td>
                <FormattedMessage
                  defaultMessage="Standard Delivery Products"
                  description="subtotal price or an order"
                  id="delivery-pincode-heading"
                />
              </td>
              <td className={classes.textRight}>
                {data?.normalProductIds?.map((SKUs) => <div>{SKUs}</div>)}
              </td>
            </>
          ) : (
            <></>
          )}
        </tr>
            </tbody>
            </table>
          </CardContent>
        </>
      )}
    </Card>
  );
};

DeliveryInfoCard.displayName = "DeliveryInfoCard";
export default DeliveryInfoCard;
