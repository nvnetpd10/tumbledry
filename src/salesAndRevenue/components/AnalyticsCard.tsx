import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import React from "react";
import FormSpacer from "@saleor/components/FormSpacer";
import Money from "@saleor/components/Money";

const useStyles = makeStyles(
  theme => ({
    cardSpacing: {
      [theme.breakpoints.down("sm")]: {
        marginBottom: theme.spacing(1)
      },
      marginBottom: theme.spacing(3),
      width: 400
    },
    cardContent: {
      "&:last-child": {
        padding: theme.spacing(2, 3)
      },
      display: "flex"
    },
    cardTitle: {
      fontSize: 23,
      fontWeight: 500 as 500
    },
    value: {
      textAlign: "left",
      fontSize: 17.5
    },
    money: {
      fontWeight: 500 as 500,
      marginLeft: theme.spacing(2)
    }
  }),
  { name: "AnalyticsCard" }
);

interface HomeAnalyticsCardProps {
  title: string;
  total_product_amount: React.ReactNode;
  total_orders: number;
  currencySymbol: string;
  helperText?: string;
}

const AnalyticsCard: React.FC<HomeAnalyticsCardProps> = props => {
  const {
    title,
    total_product_amount,
    total_orders,
    currencySymbol,
    helperText
  } = props;

  const classes = useStyles(props);

  const average_product_amount = (total_product_amount && total_orders) ? Math.round(Number(total_product_amount) / Number(total_orders)) : "";

  return (
    <Card className={classes.cardSpacing}>
      <CardContent className={classes.cardContent}>
        <div>
          <Typography className={classes.cardTitle} variant="subtitle1">
            {title}
          </Typography>
          <span>{helperText}</span>
          <FormSpacer />
          <Typography className={classes.value} color="textPrimary">
            <span>Total Product Amount:</span>
            <span className={classes.money}>
              <Money
                money={{
                  amount: Number(
                    total_product_amount !== null ? total_product_amount : ""
                  ),
                  currency: currencySymbol
                }}
              />
            </span>
          </Typography>
          <FormSpacer />
          <Typography className={classes.value} color="textPrimary">
            <span>Average Product Amount:</span>
            <span className={classes.money}>
              <Money
                money={{
                  amount: Number(
                    average_product_amount !== null
                      ? average_product_amount
                      : ""
                  ),
                  currency: currencySymbol
                }}
              />
            </span>
          </Typography>
          <FormSpacer />
          <Typography className={classes.value} color="textPrimary">
            <span>Total Order:</span>
            <span className={classes.money}>
              {(total_orders !== null && !isNaN((total_orders))) ? total_orders : 0}
            </span>
          </Typography>
        </div>
      </CardContent>
    </Card>
  );
};
AnalyticsCard.displayName = "AnalyticsCard";
export default AnalyticsCard;
