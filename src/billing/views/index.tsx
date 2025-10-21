import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import { makeStyles } from "@material-ui/core/styles";
import Skeleton from "@material-ui/lab/Skeleton";
import { parseJwt } from "@saleor/auth/utils";
import CardTitle from "@saleor/components/CardTitle";
import Container from "@saleor/components/Container";
import React, { useEffect, useState } from "react";
import { useApolloClient } from "react-apollo";
import { useIntl } from "react-intl";

import PageHeader from "../../components/PageHeader";
import useUser from "../../hooks/useUser";
import { clientPlan } from "../queries";
import moment from "moment-timezone";

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "stripe-pricing-table": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      >;
    }
  }
}

const useStyles = makeStyles(
  theme => ({
    cardContainer: {
      width: "50%"
    },
    planName: {
      fontSize: "20px"
    },
    planFeatures: {
      fontSize: "13.5px",
      lineHeight: "1px",
      textTransform: "capitalize"
    },
    planFeatureCard: {
      display: "flex",
      alignItems: "center",
      gap: "8px"
    },
    validityContainer: {
      display: "flex",
      gap: "8px"
    },
    validityDate: {
      fontWeight: "bold"
    },
    cardContent: {
      paddingTop: "0px"
    },
    cardTitle: {
      minHeight: "38px !important",
      "& span": {
        fontSize: "14px"
      }
    },
    loaderContainer: {
      display: "flex",
      justifyContent: "space-between",
      paddingRight: "20px"
    },
    skeletonLoader: {
      backgroundColor: "#cccccc",
      transformOrigin: "top",
      width: "28%",
      height: "600px",
      borderRadius: "7px"
    }
  }),
  { name: "ActiveSubscriptionCard" }
);

const BillingSection = props => {
  const intl = useIntl();
  const user = useUser();
  const [clientID, setClientID] = useState(null);
  const [planDetails, setPlanDetails] = useState(null);
  const [loadingPlanDetails, setLoadingPlanDetails] = useState(true);
  const apolloClient = useApolloClient();
  const classes = useStyles(props);

  useEffect(() => {
    const token = localStorage.getItem("auth");
    const client_id = parseJwt(token)?.client_id;
    setClientID(client_id);

    (async () => {
      try {
        const res = await apolloClient.query<any, any>({
          query: clientPlan,
          variables: {
            ClientID: btoa(`Client:${client_id}`),
            id: btoa(`Client:${client_id}`)
          }
        });
        setPlanDetails(res?.data?.clientPlanFeatures);
      } catch (err) {
        // eslint-disable-next-line no-console
        console.log(err);
      } finally {
        setLoadingPlanDetails(false);
      }
    })();
  }, []);

  return (
    <>
      <PageHeader
        title={intl.formatMessage({
          defaultMessage: "Subscription and Billing",
          id: "billing-subscription"
        })}
      ></PageHeader>
      {loadingPlanDetails ? (
        <div className={classes.loaderContainer}>
          <Skeleton className={classes.skeletonLoader} />
          <Skeleton className={classes.skeletonLoader} />
          <Skeleton className={classes.skeletonLoader} />
        </div>
      ) : (
        <>
          {planDetails?.plan ? (
            <>
              <Card className={classes.cardContainer}>
                <CardTitle title="Active plan" className={classes.cardTitle} />
                <CardContent className={classes.cardContent}>
                  <h3 className={classes.planName}>{planDetails?.plan}</h3>
                  <div className={classes.planFeatures}>
                    {planDetails?.clientFeatures?.map(item => (
                      <>
                        <div className={classes.planFeatureCard}>
                          <svg
                            className="InlineSVG Icon PriceColumn-check Icon--sm"
                            focusable="false"
                            fill="#1a1a1a"
                            color="#1a1a1a"
                            fill-opacity="0.5"
                            height="13"
                            viewBox="0 0 16 16"
                            width="13"
                          >
                            <path
                              d="m8 16c-4.418278 0-8-3.581722-8-8s3.581722-8 8-8 8 3.581722 8 8-3.581722 8-8 8zm3.0832728-11.00479172-4.0832728 4.09057816-1.79289322-1.79289322c-.39052429-.39052429-1.02368927-.39052429-1.41421356 0s-.39052429 1.02368927 0 1.41421356l2.5 2.50000002c.39052429.3905243 1.02368927.3905243 1.41421356 0l4.79037962-4.79768495c.3905243-.3905243.3905243-1.02368927 0-1.41421357-.3905243-.39052429-1.0236893-.39052429-1.4142136 0z"
                              fill-rule="evenodd"
                            ></path>
                          </svg>
                          <p>{item?.feature?.name?.toLowerCase()}</p>
                        </div>
                      </>
                    ))}
                  </div>
                  <div className={classes.validityContainer}>
                    <p>valid till</p>
                    <p className={classes.validityDate}>
                      {moment(
                        parseInt(planDetails?.validity, 10) * 1000
                      ).format("MMMM DD, YYYY")}
                    </p>
                  </div>
                  <Button
                    onClick={() => {
                      window.open(
                        "https://billing.stripe.com/p/login/test_6oE29j3yj98l3iE144",
                        "_blank"
                      );
                    }}
                    color="primary"
                    variant="contained"
                    data-test="manage-subscription"
                  >
                    Manage
                  </Button>
                </CardContent>
              </Card>
            </>
          ) : (
            <>
              <>
                <div style={{ width: "90%" }}>
                  <stripe-pricing-table
                    pricing-table-id="prctbl_1NYjzYGciazT9zYnvHriqL8Y"
                    publishable-key="pk_test_d7tb3LOmDhdT3ACPxNntsDEV00jm9aq15B"
                    customer-email={user?.user?.email}
                    client-reference-id={clientID}
                  ></stripe-pricing-table>
                </div>
              </>
            </>
          )}
        </>
      )}
    </>
  );
};

export default BillingSection;
