import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import InputLabel from "@material-ui/core/InputLabel";
import { makeStyles } from "@material-ui/core/styles";
// import CloseIcon from '@mui/icons-material/Close';
import CloseIcon from "@material-ui/icons/Close";
import Typography from "@material-ui/core/Typography";
import ToggleButton from "@material-ui/lab/ToggleButton";
import ToggleButtonGroup from "@material-ui/lab/ToggleButtonGroup";
import CardSpacer from "@saleor/components/CardSpacer";
import Container from "@saleor/components/Container";
import Grid from "@saleor/components/Grid";
import Money from "@saleor/components/Money";
import RequirePermissions from "@saleor/components/RequirePermissions";
import Skeleton from "@saleor/components/Skeleton";
import { useStatisticsQuery } from "@saleor/home/queries";
import { UserPermissionProps } from "@saleor/types";
import { PermissionEnum, ReportingPeriodV2 } from "@saleor/types/globalTypes";
import React, { useEffect, useState } from "react";

import Orders from "../../../icons/Orders";
import Sales from "../../../icons/Sales";
import {
  Home_activities_edges_node,
  Home_productTopToday_edges_node
} from "../../types/Home";
import HomeActivityCard from "../HomeActivityCard";
import HomeAnalyticsCard from "../HomeAnalyticsCard";
import HomeHeader from "../HomeHeader";
import HomeNotificationTable from "../HomeNotificationTable/HomeNotificationTable";
import HomeProductListCard from "../HomeProductListCard";
import { Link } from "react-router-dom";
import { orderSectionUrl } from "@saleor/orders/urls";
import { FormattedMessage } from "react-intl";
import moment from "moment-timezone";
import HighRiskOrders from "../../../icons/HighRiskOrders";
import MediumRiskOrders from "../../../icons/MediumRiskOrders";
import axios from "axios";
import useShop from "@saleor/hooks/useShop";
import { useShopMeta } from "@saleor/shopMeta/queries";
import { getMetaDataValue, parseJson } from "@saleor/misc";
import { analyticstListPath } from "@saleor/AnalyticsSection/url";
import { parseJwt } from "@saleor/auth/utils";
import { CardActions, IconButton } from "@material-ui/core";
import Button from "@material-ui/core/Button";
import homeicon2 from "@assets/images/homeicon2.svg";
import SVG from "react-inlinesvg";
import HomeStaticsCard from "../HomeStaticsCard/HomeStatisticsCard";
import HomeStatisticsCard from "../HomeStaticsCard/HomeStatisticsCard";
import AddCircleOutlineIcon from "@material-ui/icons/AddCircleOutline";
import SettingsIcon from "@material-ui/icons/Settings";
import { useanalyticsQuery } from "../../../AnalyticsSection/queries";
import useNavigator from "@saleor/hooks/useNavigator";

export const periodChoices = [
  { label: "Today's", value: ReportingPeriodV2.TODAY },
  { label: "Yesterday", value: ReportingPeriodV2.YESTERDAY },
  { label: "Weekly", value: ReportingPeriodV2.THIS_WEEK },
  { label: "Monthly", value: ReportingPeriodV2.THIS_MONTH },
  { label: "Quarterly", value: ReportingPeriodV2.THIS_QUARTER },
  { label: "Yearly", value: ReportingPeriodV2.THIS_YEAR }
];

const useStyles = makeStyles(theme => ({
  container: {
    display: "flex",
    justifyContent: "space-between",
    width: "73%",
    gap: "12px",
    flexWrap: "wrap"
  },
  container2: {
    display: "flex",
    // flexDirection: 'row',
    // justifyContent: 'space-between',
    // alignItems:"flex-end",
    alignItems: "baseline",
    gridColumnGap: "15px",
    gridRowGap: "0",
    // flexWrap: 'wrap',
    // overflowX: 'scroll',
    marginTop: theme.spacing(2)
  },
  card: {
    // minWidth: 275,
    // width: 300,
    width: "0px",
    // height: "fit-content",
    flex: "1 0 auto",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    padding: "4px",
    justifyContent: "space-between"
    // boxSizing: "content-box"
  },
  card3: {
    // minWidth: 275,
    // width: 300,
    width: "16%",
    height: "fit-content",
    flex: "1 0 auto",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    padding: "10px"
    // boxSizing: "content-box"
  },
  card4: {
    // minWidth: 275,
    // width: 300,
    width: "16%",
    height: "fit-content",
    flex: "1 0 auto",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    padding: "10px"
    // boxSizing: "content-box"
  },
  card5: {
    // minWidth: 275,
    // width: 300,
    width: "16%",
    height: "fit-content",
    flex: "1 0 auto",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    padding: "10px"
    // boxSizing: "content-box"
  },
  closeIcon: {
    position: "absolute",
    top: "-8px",
    right: "-4px"
  },
  svg: {
    width: "43px",
    height: "43px"
  },
  card2: {
    position: "absolute",
    width: "25%",
    height: "54vh",
    overflowY: "auto",
    // right: "0",
    // left: "100%",
    right: 0,
    top: "0",
    "&::-webkit-scrollbar": {
      width: "8px"
    },
    "&::-webkit-scrollbar-thumb": {
      borderRadius: "10px",
      backgroundColor: "#808080.",
      boxShadow: "inset 0 0 6px rgba(0,0,0,.5)"
    },
    "&::-webkit-scrollbar-track": {
      borderRadius: "10px",
      backgroundColor: "#808080.",
      boxShadow: "inset 0 0 6px rgba(0,0,0,.4)"
    }
  },
  title: {
    fontSize: 17,
    fontWeight: "bold"
    // marginTop: "9px"
  },
  word: {
    display: "inline",
    // fontWeight: "bold",
    textAlign: "center",
    fontStyle: "italic",
    color: "#06847B"
  },
  centerActions: {
    display: "flex",
    justifyContent: "center",
    borderTop: "1px solid #000",
    boxSizing: "border-box",
    width: "100%",
    marginTop: "2px",
    padding: "0px",
    paddingTop: "9px",
    paddingBottom: "10px"
  },
  button: {
    // marginTop: theme.spacing(1), // Decrease the margin between the button and the text
    boxShadow: "0 5px 5px rgba(0, 0, 0, 0.1)",
    // padding: theme.spacing(1, 2) // Increase the padding of the button text
    padding: "10px 12px"
  }
}));

export interface HomePageProps extends UserPermissionProps {
  activities: Home_activities_edges_node[];
  // ordersToCapture: number;
  ordersToFulfill: number;
  mediumRiskOrders: number;
  highRiskOrders: number;
  productsOutOfStock: number;
  topProducts?: Home_productTopToday_edges_node[];
  userName: string;
  // onOrdersToCaptureClick: () => void;
  onOrdersToFulfillClick: () => void;
  onProductClick: (productId: string, variantId: string) => void;
  onProductsOutOfStockClick: () => void;
  onMediumRiskOrdersClick: () => void;
  onHighRiskOrdersClick: () => void;
}

const HomePage: React.FC<HomePageProps> = props => {
  const {
    userName,
    topProducts,
    onProductClick,
    activities,
    // onOrdersToCaptureClick,
    onOrdersToFulfillClick,
    onProductsOutOfStockClick,
    onMediumRiskOrdersClick,
    onHighRiskOrdersClick,
    // ordersToCapture,
    ordersToFulfill,
    mediumRiskOrders,
    highRiskOrders,
    productsOutOfStock,
    userPermissions
  } = props;

  const shop = useShop();
  const navigate = useNavigator();

  const token = localStorage.getItem("auth");
  const client =
    process.env.REACT_APP_EXTERNAL_CLIENT ||
    parseJwt(token)?.client_name ||
    (shop && shop?.domain?.url?.split("/")[2]);
  // console.log("token", parseJwt(token));
  let clientId = client?.includes("stage")
    ? client?.split("stage")[0]
    : client?.split("hapi")[0];
  let baseUrl = client?.includes("stage")
    ? "https://farzitrackerstage.farziengineer.co"
    : "https://farzitracker.farziengineer.co";

  if (clientId?.includes("plix")) {
    clientId = "plixlifefc";
  }
  const { data, loading: shopMetaCallLoading } = useShopMeta({
    displayLoader: true
  });
  // console.log("clientId", clientId);
  let CLIENT_ID = parseJwt(token)?.client_id;
  // console.log("CLIENT_ID", CLIENT_ID);
  const privateMeta = data?.shopmeta?.edges[0]?.node?.privateMetadata;
  const analyticsClientData =
    privateMeta &&
    getMetaDataValue(privateMeta, "analytics_client_data") &&
    parseJson(getMetaDataValue(privateMeta, "analytics_client_data"));

  // const { data: client_search, refetch } = useanalyticsQuery({
  //   displayLoader: true
  // });
  axios.interceptors.request.use(function (config) {
    if (
      config?.url?.includes("farzitracker") &&
      analyticsClientData?.client_secret
    ) {
      config.headers["x-client-secret"] = analyticsClientData?.client_secret;
    }
    return config;
  });

  const classes = useStyles(props);
  const [period, setPeriod] = useState(ReportingPeriodV2.TODAY);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [homepageData, setHomepageData] = useState<any>({});
  const [loading, setLoading] = useState(true);
  // const { data: statistics, refetch: refetchStatistics } = useStatisticsQuery({
  //   variables: { period }
  // });
  // const orders = statistics?.ordersTotal?.totalCount;
  // const sales = statistics?.salesAmount?.gross;

  // useEffect(() => {
  //   refetchStatistics();
  // }, [period]);

  useEffect(() => {
    if (clientId && analyticsClientData?.client_secret) {
      setLoading(true);
      axios
        .get(
          `${baseUrl}/home-statistics?period=${period}&client_id=${clientId}`
        )
        .then(response => {
          const responseData = response?.data;
          if (responseData?.status === "success") {
            setHomepageData(responseData);
            setLoading(false);
          }
        })
        .catch(err => {
          console.error("Farzitracker Home Statistics API Error --> ", err);
          setLoading(false);
        });
    }
  }, [period, clientId, analyticsClientData?.client_secret]);

  const setDatePeriod = () => {
    let now = moment().tz("Asia/Kolkata");
    let startDate;
    let endDate = now
      .clone()
      .startOf("day")
      .format("MMM Do YYYY");
    switch (period) {
      case "TODAY": {
        startDate = now
          .clone()
          .startOf("day")
          .format("MMM Do YYYY");
        break;
      }
      case "YESTERDAY": {
        startDate = now
          .clone()
          .subtract(1, "day")
          .startOf("day")
          .format("MMM Do YYYY");
        endDate = now
          .clone()
          .subtract(1, "day")
          .startOf("day")
          .format("MMM Do YYYY");
        break;
      }
      case "THIS_WEEK": {
        startDate = now
          .clone()
          .startOf("week")
          .format("MMM Do YYYY");
        break;
      }
      case "THIS_MONTH": {
        startDate = now
          .clone()
          .startOf("month")
          .format("MMM Do YYYY");
        break;
      }
      case "THIS_QUARTER": {
        const this_month = now.month();
        let quarter_month = -1;
        if (this_month < 3) {
          quarter_month = 0;
        } else if (this_month < 6) {
          quarter_month = 3;
        } else if (this_month < 9) {
          quarter_month = 6;
        } else {
          quarter_month = 9;
        }
        startDate = now
          .clone()
          .month(quarter_month)
          .startOf("month")
          .format("MMM Do YYYY");
        break;
      }
      case "THIS_YEAR": {
        startDate = now
          .clone()
          .startOf("year")
          .format("MMM Do YYYY");
        break;
      }
    }

    setStartDate(startDate);
    setEndDate(endDate);
  };

  useEffect(() => {
    setDatePeriod();
  }, [period]);

  return (
    <Container
      style={{
        padding: "0px  0px",
        position: "relative",
        maxWidth: "100%"
      }}
    >
      <HomeHeader userName={userName} />
      <CardSpacer />
      <Grid className={classes.container2}>
        <div className={classes.container}>
          <Card className={classes.card}>
            {/* <IconButton className={classes.closeIcon}>
              <CloseIcon />
            </IconButton> */}
            <CardContent style={{ padding: 0 }}>
              <SettingsIcon className={classes.svg} />
              <Typography className={classes.title}>
                Customize Loyalty Widget
              </Typography>
              <Typography
                style={{
                  marginTop: "11px",
                  textAlign: "center",
                  fontStyle: "italic",
                }}
                color="inherit"
              >
                Change <span className={classes.word}>text, design, featured coupons</span> and more on the loyalty widget.
              </Typography>
            </CardContent>
            <CardActions className={classes.centerActions}>
              <Button
                className={classes.button}
                variant="contained"
                size="small"
                color="primary"
                onClick={() => navigate("/storefront")}
              >
                Customize Widget
              </Button>
            </CardActions>
          </Card>
          {/* <CardSpacer /> */}
          <Card className={classes.card}>
            {/* <IconButton className={classes.closeIcon}>
              <CloseIcon />
            </IconButton> */}
            <CardContent style={{ padding: 0 }}>
              <SettingsIcon className={classes.svg} />
              <Typography className={classes.title}>
                Engage with Customers
              </Typography>
              <Typography
                style={{
                  marginTop: "9px",
                  textAlign: "center",
                  fontStyle: "italic",
                }}
                color="inherit"
              >
                Set the <span className={classes.word}>frequency, template and channel to engage</span> with the customers.
              </Typography>
            </CardContent>
            <CardActions className={classes.centerActions}>
              <Button
                className={classes.button}
                variant="contained"
                size="small"
                color="primary"
                onClick={() => navigate("/engagement")}
              >
                Edit Engagement
              </Button>
            </CardActions>
          </Card>
          {/* <CardSpacer /> */}
          <Card className={classes.card}>
            {/* <IconButton className={classes.closeIcon}>
              <CloseIcon />
            </IconButton> */}
            <CardContent style={{ padding: 0 }}>
              <SettingsIcon className={classes.svg} />
              <Typography className={classes.title}>Program Flow</Typography>
              <Typography
                style={{
                  marginTop: "9px",
                  textAlign: "center",
                  fontStyle: "italic",
                }}
                color="inherit"
              >
                <span className={classes.word}>Reward customers</span> with loyalty points on actions like <span className={classes.word}>registerations, purchase,</span> etc.
              </Typography>
            </CardContent>
            <CardActions className={classes.centerActions}>
              <Button
                className={classes.button}
                variant="contained"
                size="small"
                color="primary"
                onClick={() => navigate("/programFlow")}
              >
                Edit Program Flow
              </Button>
            </CardActions>
          </Card>
          {/* <CardSpacer /> */}
          <Card className={classes.card}>
            <CardContent style={{ padding: 0 }}>
              <AddCircleOutlineIcon className={classes.svg} />
              <Typography className={classes.title}>
                Analyse Loyalty Program
              </Typography>
              <Typography color="primary">
                Analyse reports like <span className={classes.word}>total cashback credited, redeemed, average cashback credit per order,</span> etc.
              </Typography>
            </CardContent>
            <CardActions className={classes.centerActions}>
              <Button
                className={classes.button}
                variant="contained"
                size="small"
                color="primary"
                onClick={() => navigate("/loyalty/cashbackanalytics")}
              >
                Discover
              </Button>
            </CardActions>
          </Card>
          {/* <CardSpacer /> */}
          {/* <Card className={classes.card}>
            <CardContent style={{ padding: 0 }}>
              <AddCircleOutlineIcon className={classes.svg} />
              <Typography className={classes.title}>
                Discover what else you can do
              </Typography>
              <Typography color="primary">
                Be an advance user! Check out our full suite of widgets and
                feature and discover how judge me can help boost your user
                engagement and sales.
              </Typography>
            </CardContent>
            <CardActions className={classes.centerActions}>
              <Button
                className={classes.button}
                variant="contained"
                size="small"
                color="primary"
              >
                Discover All
              </Button>
            </CardActions>
          </Card> */}

          {/* <div className={classes.card2}>
            <HomeActivityCard activities={activities} />
          </div> */}
        </div>
        {/* <div className={classes.card2}>
          <HomeActivityCard activities={activities} />
        </div> */}
      </Grid>
      <div>
        <HomeStatisticsCard />
      </div>
    </Container>
  );
};
HomePage.displayName = "HomePage";
export default HomePage;
