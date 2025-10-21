import useShop from "@saleor/hooks/useShop";
import React, { useEffect, useState } from "react";
import Form from "@saleor/components/Form";
import AppHeader from "@saleor/components/AppHeader";
import { Container } from "@saleor/components/Container";
import { sectionNames } from "@saleor/intl";
import PageHeader from "@saleor/components/PageHeader";
import { useIntl } from "react-intl";
import { CircularProgress, Grid, makeStyles } from "@material-ui/core";
import AnalyticsCard from "../AnalyticsCard";
import SingleSelectField from "../../../components/SingleSelectField";
import useNotifier from "../../../hooks/useNotifier";
import axios from "axios";
import { useShopMeta } from "@saleor/shopMeta/queries";
import { getMetaDataValue, parseJson } from "@saleor/misc";
import { parseJwt } from "@saleor/auth/utils";
import { useanalyticsQuery } from "../../../AnalyticsSection/queries";

const useStyles = makeStyles(
  theme => ({
    root: {
      justifyContent: "space-between"
    },
    icon: {
      "& path": {
        fill: theme.palette.primary.main
      }
    },
    month: {
      width: 200,
      zIndex: 0
    },
    year: {
      width: 150,
      zIndex: 0,
      marginRight: theme.spacing(2)
    },
    loader: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      height: "Calc(100vh - 226px)"
    }
  }),
  { name: "SalesAndRevenueListPage" }
);

interface SalesAndRevenueListPageProps {
  onBack: () => void;
  currencySymbol: string;
}

export interface SalesAndRevenueListPageFormData {
  month: number;
  year: number;
}

const initialForm: SalesAndRevenueListPageFormData = {
  month: new Date().getMonth(),
  year: new Date().getFullYear()
};

export const SalesAndRevenueListPage: React.FC<SalesAndRevenueListPageProps> = props => {
  const { onBack, currencySymbol } = props;

  const shop = useShop();
  const intl = useIntl();
  const notify = useNotifier();
  const classes = useStyles(props);
  const [resData, setResData] = useState<any>(null);
  const { data, loading:shopMetaCallLoading } = useShopMeta({
    displayLoader: true
  });

  const token = localStorage.getItem("auth");
  const client =
    process.env.REACT_APP_EXTERNAL_CLIENT ||
    parseJwt(token)?.client_name ||
    (shop && shop?.domain?.url?.split("/")[2]);
  let clientId = client?.includes("stage")
    ? client?.split("stage")[0]
    : client?.split("hapi")[0];
  const baseUrl = client?.includes("stage")
    ? "https://farzitrackerstage.farziengineer.co"
    : "https://farzitracker.farziengineer.co";

  if (clientId?.includes("plix")) {
    clientId = "plixlifefc"
  }

  const privateMeta = data?.shopmeta?.edges[0]?.node?.privateMetadata;
  const analyticsClientData =
    privateMeta &&
    getMetaDataValue(privateMeta, "analytics_client_data") &&
    parseJson(getMetaDataValue(privateMeta, "analytics_client_data"));

    const { data: client_search,  refetch } = useanalyticsQuery({
      displayLoader: true
    });
  axios.interceptors.request.use(function(config) {
    if (
      config?.url?.includes("farzitracker") &&
      analyticsClientData?.client_secret
    ) {
      config.headers["x-client-secret"] = analyticsClientData?.client_secret;
    }
    return config;
  });

  const monthChoices = [
    { label: "January", value: 0 },
    { label: "February", value: 1 },
    { label: "March", value: 2 },
    { label: "April", value: 3 },
    { label: "May", value: 4 },
    { label: "June", value: 5 },
    { label: "July", value: 6 },
    { label: "August", value: 7 },
    { label: "September", value: 8 },
    { label: "October", value: 9 },
    { label: "November", value: 10 },
    { label: "December", value: 11 }
  ];

  const yearChoices = [
    { label: "2022", value: 2022 },
    { label: "2023", value: 2023 }
  ];

  return (
    <Form initial={initialForm}>
      {({ change, data }) => {
        useEffect(() => {
          const handleTotalSales = async () => {
            if (clientId && analyticsClientData?.client_secret) {
              try {
                setResData(null);
                const res = await axios.get(
                  `${baseUrl}/track/total-sales-calculation?client_id=${clientId}&month=${data?.month + 1}&year=${data?.year}`
                );
                const response = (res && res?.data?.data?.[0]) ? res?.data?.data?.[0] : "empty_data"
                setResData(response);
              } catch (error) {
                setResData("empty_data");
                notify({
                  status: "error",
                  text: "Failed in getting url!"
                });
              }
            }
          };
          handleTotalSales();
        }, [data?.month, data?.year, clientId, analyticsClientData?.client_secret]);

        const netTotalProducts = resData ? (Number(resData?.total_draft_order_price) + Number(resData?.total_sale)) : "";
        const netTotalOrder = resData ? (Number(resData?.total_draft_order) + Number(resData?.total_order)) : 0;

        return (
          <Container>
            <AppHeader onBack={onBack}>
              {intl.formatMessage(sectionNames.configuration)}
            </AppHeader>
            <PageHeader
              title={intl.formatMessage(sectionNames.salesAndRevenue)}
            >
              <SingleSelectField
                choices={yearChoices}
                label={intl.formatMessage({
                  defaultMessage: "Select Year",
                  id: "year"
                })}
                name={"year" as keyof SalesAndRevenueListPageFormData}
                value={String(data.year)}
                onChange={change}
                className={classes.year}
              />
              <SingleSelectField
                choices={monthChoices}
                label={intl.formatMessage({
                  defaultMessage: "Select Month",
                  id: "month"
                })}
                name={"month" as keyof SalesAndRevenueListPageFormData}
                value={String(data.month)}
                onChange={change}
                className={classes.month}
              />
            </PageHeader>
            {resData ? (
              <Grid container spacing={1} className={classes.root}>
                <AnalyticsCard
                  title={intl.formatMessage({
                    defaultMessage: "Total Sales",
                    description: "card title",
                    id: "card_title"
                  })}
                  total_product_amount={netTotalProducts}
                  total_orders={netTotalOrder}
                  currencySymbol={currencySymbol}
                />
                <AnalyticsCard
                  title={intl.formatMessage({
                    defaultMessage: "Draft sales",
                    description: "card title",
                    id: "card_title"
                  })}
                  total_product_amount={
                    resData ? resData?.total_draft_order_price : ""
                  }
                  total_orders={
                    resData ? resData?.total_draft_order : 0
                  }
                  currencySymbol={currencySymbol}
                />
                <AnalyticsCard
                  title={intl.formatMessage({
                    defaultMessage: "Cancelled sales",
                    description: "card title",
                    id: "card_title"
                  })}
                  total_product_amount={
                    resData
                      ? resData?.total_canceled_order_price
                      : ""
                  }
                  total_orders={
                    resData ? resData?.total_canceled_order : 0
                  }
                  currencySymbol={currencySymbol}
                />
                <AnalyticsCard
                  title={intl.formatMessage({
                    defaultMessage: "Net sales",
                    description: "card title",
                    id: "card_title"
                  })}
                  total_product_amount={
                    resData ? resData?.total_sale : ""
                  }
                  total_orders={
                    resData ? resData?.total_order : 0
                  }
                  currencySymbol={currencySymbol}
                />
              </Grid>
            ) : (
              <div className={classes.loader}>
                <CircularProgress size={50} />
              </div>
            )}
          </Container>
        );
      }}
    </Form>
  );
};
export default SalesAndRevenueListPage;
