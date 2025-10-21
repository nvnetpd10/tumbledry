import {
  Container,
  Grid,
  Card,
  IconButton,
  CardContent,
  CardActions,
  Button
} from "@material-ui/core";
import useNavigator from "@saleor/hooks/useNavigator";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import Skeleton from "@saleor/components/Skeleton";
import React, { useEffect, useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import HomeActivityCard from "../HomeActivityCard";
import HomeHeader from "../HomeHeader";
import homeicon2 from "@assets/images/homeicon2.svg";
import CloseIcon from "@material-ui/icons/Close";
import SVG from "react-inlinesvg";
import CardSpacer from "@saleor/components/CardSpacer";
import ForumIcon from "@material-ui/icons/Forum";
import StarRateIcon from "@material-ui/icons/StarRate";
import TelegramIcon from "@material-ui/icons/Telegram";
import RateReviewIcon from "@material-ui/icons/RateReview";
import { customerUrl } from "../../../customers/urls";
import {
  AnalyticsUrlQueryParams,
  HomeStatisticsAverageRatingReportDetailsPageNew,
  HomeStatisticsEmailSentReportDetailsPageNew,
  HomeStatisticsQaReceivedReportDetailsPageNew,
  HomeStatisticsReviewReportDetailsPageNew,
  HomeStatisticsReviewReportUrl,
  homestatisticsUrl
} from "../../url";
import { AnalyticsData } from "../../../AnalyticsSection/components/AnalyticsDataTracker/AnalyticsDataTracker";
import { useWindowWidth } from "@saleor/hooks/useWindowWidth";
import {
  DATE_FORMAT_OPTIONS,
  // DATE_FORMAT_OPTIONS,
  // DATE_FORMAT_OPTIONS,
  getFormattedDate
} from "../../utils";
import axios from "axios";
import { parseJwt } from "@saleor/auth/utils";
import useShop from "@saleor/hooks/useShop";
import moment from "moment-timezone";

const useStyles = makeStyles(theme => ({
  container: {
    display: "flex",
    justifyContent: "space-between",
    width: "100%",
    gap: "20px",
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
    cursor: "pointer",
    width: "16%",
    height: "fit-content",
    flex: "1 0 auto",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    // alignItems: "center",
    textAlign: "center",
    padding: "10px",
    boxSizing: "content-box"
  },
  closeIcon: {
    position: "absolute",
    top: "15px",
    // right: "-4px"
    left: "13px",
    width: "28px",
    height: "31px"
  },
  svg: {
    width: "35px",
    height: "45px"
  },
  card2: {
    position: "absolute",
    width: "20%",
    height: "70vh",
    overflowY: "scroll",
    right: "0",
    top: "0"
  },
  // card2::-webkit-scrollbar{
  //   width:"5px",
  //   borderRadius:"10px"
  // },
  title: {
    fontSize: 50,
    fontWeight: "bold",
    marginTop: "9px",
    // marginLeft:"-46px",
    textAlign: "left"
  },
  title3: {
    fontSize: 50,
    fontWeight: "bold",
    marginTop: "9px",
    display: "flex",
    // marginLeft:"-46px",
    textAlign: "left"
  },
  title2: {
    fontSize: 44,
    fontWeight: "bold",
    marginTop: "25px"
  },
  currency: {
    fontSize: "24px",
    marginRight: "12px"
  },
  word: {
    display: "flex",
    flexWrap: "wrap",
    // width: "37vh",
    // fontWeight: "bold",
    textAlign: "left",
    marginTop: "-10px",
    fontStyle: "italic"
  },
  centerActions: {
    display: "flex",
    justifyContent: "center",
    borderTop: "1px solid #000",
    boxSizing: "border-box",
    width: "111%",
    marginTop: theme.spacing(1),
    padding: "0px",
    paddingTop: "17px"
  },
  skeletonLoader: {
    backgroundColor: "#EFF5F8",
    minWidth: "6rem",
    minHeight: 10
  }
}));

interface HomeOrdersCardProps {
  userName: string;
}
interface IAnalyticsTrackerCardProps {
  selectedEndDate: Date;
  selectedStartDate: Date;
  comparisonEndDate: Date;
  comparisonStartDate: Date;
  analyticsData: AnalyticsData;
  selectedDateRangeString: string;
  comparisonDateRangeString: string;
  loading: boolean;
  params: AnalyticsUrlQueryParams;
}

moment.tz.setDefault("Asia/Kolkata");

const HomeStatisticsCard: React.FC<IAnalyticsTrackerCardProps> = props => {
  // const { userName } = props;
  const {
    selectedStartDate,
    selectedEndDate,
    comparisonStartDate,
    comparisonEndDate
  } = props;
  const intl = useIntl();
  const [width] = useWindowWidth();
  // const navigate = useNavigator();
  const navigate = useNavigator();
  const classes = useStyles(props);
  const shop = useShop();

  const token = localStorage.getItem("auth");

  const client =
    process.env.REACT_APP_EXTERNAL_CLIENT ||
    parseJwt(token)?.client_name ||
    (shop && shop?.domain?.url?.split("/")[2]);
  const baseUrl = client?.includes("stage")
    ? "https://farzitrackerstage.farziengineer.co"
    : "https://farzitracker.farziengineer.co";

  const [analyticsData, setAnalyticsData] = useState(null);
  const [homeStats, setHomeStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [homeStatsLoading, setHomeStatsLoading] = useState(true);

  const tokenid = parseJwt(token)?.client_id;

  useEffect(() => {
    if (tokenid) {
      setLoading(true);
      setHomeStatsLoading(true);

      const endDate = moment().format("YYYY-MM-DD");
      const startDate = moment(endDate)
        .subtract(30, "days")
        .format("YYYY-MM-DD");

      axios
        .get(
          `${baseUrl}/farzione/total-cashback-analytics?client_id=${tokenid}`
        )
        .then(response => {
          // console.log("response",response)
          const responseData: AnalyticsData = response?.data;
          // console.log("response data" , responseData);
          if (responseData?.status === "success") {
            setAnalyticsData(responseData);
            setLoading(false);
          }
        })
        .catch(err => {
          console.error("Analytics Total Cencelled Orders API Error --> ", err);
          setLoading(false);
        });

      axios
        .get(
          `${baseUrl}/farzione/home-statistics?client_id=${tokenid}`
        )
        .then(response => {
          // console.log("response",response)
          const responseData: AnalyticsData = response?.data;
          // console.log("response data" , responseData);
          if (responseData?.status === "success") {
            setHomeStats(responseData);
            setHomeStatsLoading(false);
          }
        })
        .catch(err => {
          console.error("Analytics Total Cencelled Orders API Error --> ", err);
          setHomeStatsLoading(false);
        });
    }
  }, [tokenid]);

  const handleClick = () => {
    // Navigate to another component

    const startDateFormatted = getFormattedDate(
      selectedStartDate,
      DATE_FORMAT_OPTIONS?.Type_1
    );
    const endDateFormatted = getFormattedDate(
      selectedEndDate,
      DATE_FORMAT_OPTIONS?.Type_1
    );
    const comparisonStartDateFormatted = getFormattedDate(
      comparisonStartDate,
      DATE_FORMAT_OPTIONS?.Type_1
    );
    const comparisonEndDateFormatted = getFormattedDate(
      comparisonEndDate,
      DATE_FORMAT_OPTIONS?.Type_1
    );

    navigate(
      HomeStatisticsReviewReportDetailsPageNew({
        startDate: getFormattedDate(
          selectedStartDate,
          DATE_FORMAT_OPTIONS?.Type_1
        ),
        endDate: getFormattedDate(selectedEndDate, DATE_FORMAT_OPTIONS?.Type_1),
        comparisonStartDate: getFormattedDate(
          comparisonStartDate,
          DATE_FORMAT_OPTIONS?.Type_1
        ),
        comparisonEndDate: getFormattedDate(
          comparisonEndDate,
          DATE_FORMAT_OPTIONS?.Type_1
        )
      })
    );
  };

  const handleEmailSentClick = () => {
    // Navigate to another component

    const startDateFormatted = getFormattedDate(
      selectedStartDate,
      DATE_FORMAT_OPTIONS?.Type_1
    );
    const endDateFormatted = getFormattedDate(
      selectedEndDate,
      DATE_FORMAT_OPTIONS?.Type_1
    );
    const comparisonStartDateFormatted = getFormattedDate(
      comparisonStartDate,
      DATE_FORMAT_OPTIONS?.Type_1
    );
    const comparisonEndDateFormatted = getFormattedDate(
      comparisonEndDate,
      DATE_FORMAT_OPTIONS?.Type_1
    );
    navigate(
      HomeStatisticsEmailSentReportDetailsPageNew("email-sent", {
        startDate: startDateFormatted,
        endDate: endDateFormatted,
        comparisonStartDate: comparisonStartDateFormatted,
        comparisonEndDate: comparisonEndDateFormatted
      }),
      false,
      true
    );
  };
  const handleQaReceivedClick = () => {
    // Navigate to another component

    const startDateFormatted = getFormattedDate(
      selectedStartDate,
      DATE_FORMAT_OPTIONS?.Type_1
    );
    const endDateFormatted = getFormattedDate(
      selectedEndDate,
      DATE_FORMAT_OPTIONS?.Type_1
    );
    const comparisonStartDateFormatted = getFormattedDate(
      comparisonStartDate,
      DATE_FORMAT_OPTIONS?.Type_1
    );
    const comparisonEndDateFormatted = getFormattedDate(
      comparisonEndDate,
      DATE_FORMAT_OPTIONS?.Type_1
    );
    navigate(
      HomeStatisticsQaReceivedReportDetailsPageNew("qa-received", {
        startDate: startDateFormatted,
        endDate: endDateFormatted,
        comparisonStartDate: comparisonStartDateFormatted,
        comparisonEndDate: comparisonEndDateFormatted
      }),
      false,
      true
    );
  };
  const handleAverageRatingClick = () => {
    // Navigate to another component

    const startDateFormatted = getFormattedDate(
      selectedStartDate,
      DATE_FORMAT_OPTIONS?.Type_1
    );
    const endDateFormatted = getFormattedDate(
      selectedEndDate,
      DATE_FORMAT_OPTIONS?.Type_1
    );
    const comparisonStartDateFormatted = getFormattedDate(
      comparisonStartDate,
      DATE_FORMAT_OPTIONS?.Type_1
    );
    const comparisonEndDateFormatted = getFormattedDate(
      comparisonEndDate,
      DATE_FORMAT_OPTIONS?.Type_1
    );
    navigate(
      HomeStatisticsAverageRatingReportDetailsPageNew("average-rating", {
        startDate: startDateFormatted,
        endDate: endDateFormatted,
        comparisonStartDate: comparisonStartDateFormatted,
        comparisonEndDate: comparisonEndDateFormatted
      }),
      false,
      true
    );
  };

  return (
    <Container
      style={{ padding: "1px  1px", position: "relative", maxWidth: "100%" }}
    >
      {/* <HomeHeader userName={userName} /> */}
      <Typography className={classes.title2}>Statistics</Typography>
      <Grid className={classes.container2}>
        <div className={classes.container}>
          <Card
            className={classes.card}
            // onClick={handleQaReceivedClick}
          >
            <div style={{ padding: "17px 0px" }}>
              {/* <IconButton className={classes.closeIcon}> */}
              {/* <ForumIcon className={classes.closeIcon} /> */}
              {/* </IconButton> */}

              <Typography
                className={classes.title3}
                color="primary"
                style={{ display: "flex", justifyContent: "space-between" }}
              >
                <div>
                  {homeStatsLoading ? (
                    <>
                      <Skeleton className={classes.skeletonLoader} />
                    </>
                  ) : (
                    <>{homeStats?.total_order_through_wallet_coupon}</>
                  )}
                </div>
                {/* <span
                  style={{
                    marginLeft: "-5px",
                    placeItems: "top",
                    color:
                      homeStats?.total_order_through_wallet_coupon_growth_rate <
                      0
                        ? "red"
                        : homeStats?.total_order_through_wallet_coupon_growth_rate ==
                          0
                        ? "black"
                        : "#90ee90",
                    fontSize: "15px"
                  }}
                >
                  {homeStats?.total_order_through_wallet_coupon_growth_rate ||
                    0}
                  %
                </span> */}
              </Typography>

              <Typography color="primary">
                <span className={classes.word}>
                  orders placed using wallet points or coupons 
                </span>
              </Typography>
            </div>
          </Card>
          <Card
            className={classes.card}
            // onClick={handleAverageRatingClick}
          >
            <div style={{ padding: "17px 0px" }}>
              {/* <IconButton className={classes.closeIcon}> */}
              {/* <StarRateIcon className={classes.closeIcon} /> */}
              {/* </IconButton> */}
              <Typography
                className={classes.title3}
                color="primary"
                style={{ display: "flex", justifyContent: "space-between" }}
              >
                <div>
                  {homeStatsLoading ? (
                    <>
                      <Skeleton className={classes.skeletonLoader} />
                    </>
                  ) : (
                    <>
                      <div>
                        {Math.trunc(
                          homeStats?.total_order_sum_through_wallet_coupon || 0
                        )}
                        <span className={classes.currency}>
                          {homeStats.currency}
                        </span>
                      </div>
                    </>
                  )}
                </div>
                {/* <span
                  style={{
                    marginLeft: "-5px",
                    color:
                      homeStats?.total_order_through_wallet_coupon_growth_rate <
                      0
                        ? "red"
                        : homeStats?.total_order_through_wallet_coupon_growth_rate ==
                          0
                        ? "black"
                        : "#90ee90",
                    fontSize: "15px"
                  }}
                >
                  {homeStats?.total_order_sum_through_wallet_coupon_growth_rate ||
                    0}
                  %
                </span> */}
              </Typography>

              <Typography color="primary">
                <span className={classes.word}>
                  worth of orders placed using wallet points or coupons
                </span>
              </Typography>
            </div>
          </Card>
          <Card className={classes.card}>
            <div style={{ padding: "17px 0px" }}>
              {/* <IconButton className={classes.closeIcon}> */}
              {/* <RateReviewIcon className={classes.closeIcon} /> */}
              {/* </IconButton> */}
              <Typography
                className={classes.title}
                color="primary"
                style={{ display: "flex", justifyContent: "space-between" }}
              >
                <div>
                  {homeStatsLoading ? (
                    <>
                      <Skeleton className={classes.skeletonLoader} />
                    </>
                  ) : (
                    <>{homeStats?.total_order_through_referral}</>
                  )}
                </div>
                {/* <span
                  style={{
                    marginLeft: "-5px",
                    color:
                      homeStats?.total_order_through_wallet_coupon_growth_rate <
                      0
                        ? "red"
                        : homeStats?.total_order_through_wallet_coupon_growth_rate ==
                          0
                        ? "black"
                        : "#90ee90",
                    fontSize: "15px"
                  }}
                >
                  {homeStats?.total_order_through_referral_growth_rate || 0}%
                </span> */}
              </Typography>
              <Typography color="primary">
                <span className={classes.word}>
                  orders placed from customers acquired through referral
                </span>
              </Typography>
            </div>
          </Card>
          <Card className={classes.card}>
            <div style={{ padding: "17px 0px" }}>
              {/* <IconButton className={classes.closeIcon}> */}
              {/* <TelegramIcon className={classes.closeIcon} /> */}
              {/* </IconButton> */}
              <Typography
                className={classes.title}
                color="primary"
                style={{ display: "flex", justifyContent: "space-between" }}
              >
                <div>
                  {homeStatsLoading ? (
                    <>
                      <Skeleton className={classes.skeletonLoader} />
                    </>
                  ) : (
                    <>
                      {" "}
                      {Math.trunc(
                        homeStats?.total_order_sum_through_referral || 0
                      )}
                      <span className={classes.currency}>
                        {homeStats.currency}
                      </span>
                    </>
                  )}
                </div>
                {/* <span
                  style={{
                    marginLeft: "-5px",
                    color:
                      homeStats?.total_order_through_wallet_coupon_growth_rate <
                      0
                        ? "red"
                        : homeStats?.total_order_through_wallet_coupon_growth_rate ==
                          0
                        ? "black"
                        : "#90ee90",
                    fontSize: "15px"
                  }}
                >
                  {homeStats?.total_order_sum_through_refferal_growth_rate || 0}
                  %
                </span> */}
              </Typography>
              <Typography color="primary">
                <span className={classes.word}>
                  worth of orders placed from customers acquired through
                  referral 
                </span>
              </Typography>
            </div>
          </Card>
        </div>
      </Grid>
      <Grid className={classes.container2}>
        <div className={classes.container}>
          <Card
            className={classes.card}
            // onClick={handleClick}
          >
            <div style={{ padding: "17px 0px" }}>
              {/* <IconButton className={classes.closeIcon}> */}
              {/* <RateReviewIcon className={classes.closeIcon} /> */}
              {/* </IconButton> */}
              <Typography className={classes.title} color="primary">
                {loading ? (
                  <>
                    <Skeleton className={classes.skeletonLoader} />
                  </>
                ) : (
                  <>{analyticsData?.total_customers}</>
                )}
                {/* <span
                  style={{ color: "red", fontSize: "15px", marginLeft: "-2px" }}
                >
                  12.45%
                </span> */}
              </Typography>
              <Typography color="primary">
                <span className={classes.word}>
                  customers have balance in their wallet
                </span>
              </Typography>
            </div>
          </Card>
          <Card
            className={classes.card}
            // onClick={handleEmailSentClick}
          >
            <div style={{ padding: "17px 0px" }}>
              {/* <TelegramIcon className={classes.closeIcon} /> */}
              <Typography className={classes.title} color="primary">
                {loading ? (
                  <>
                    <Skeleton className={classes.skeletonLoader} />
                  </>
                ) : (
                  <>{Math.trunc(analyticsData?.total_wallet_balance || 0)}</>
                )}
                {/* <span
                  style={{ color: "red", fontSize: "15px", marginLeft: "-2px" }}
                >
                  12.45%
                </span> */}
              </Typography>
              <Typography color="primary">
                <span className={classes.word}>
                  total points in all wallets combined
                </span>
              </Typography>
            </div>
          </Card>
          <Card className={classes.card}>
            <div style={{ padding: "17px 0px" }}>
              {/* <StarRateIcon className={classes.closeIcon} /> */}
              <Typography
                className={classes.title3}
                color="primary"
                style={{ display: "flex", justifyContent: "space-between" }}
              >
                <div>
                  {homeStatsLoading ? (
                    <>
                      <Skeleton className={classes.skeletonLoader} />
                    </>
                  ) : (
                    <>{homeStats?.total_customers_cashback_credited}</>
                  )}
                </div>
                {/* <span
                  style={{
                    marginLeft: "-5px",
                    color:
                      homeStats?.total_order_through_wallet_coupon_growth_rate <
                      0
                        ? "red"
                        : homeStats?.total_order_through_wallet_coupon_growth_rate ==
                          0
                        ? "black"
                        : "#90ee90",
                    fontSize: "15px"
                  }}
                >
                  {homeStats?.total_scratch_cards_played_growth_rate || 0}%
                </span> */}
              </Typography>

              <Typography color="primary">
                <span className={classes.word}>
                  customers have received wallet points
                </span>
              </Typography>
            </div>
          </Card>
          <Card className={classes.card}>
            <div style={{ padding: "17px 0px" }}>
              {/* <ForumIcon className={classes.closeIcon} /> */}
              <Typography
                className={classes.title3}
                color="primary"
                style={{ display: "flex", justifyContent: "space-between" }}
              >
                <div>
                  {homeStatsLoading ? (
                    <>
                      <Skeleton className={classes.skeletonLoader} />
                    </>
                  ) : (
                    <>{homeStats?.total_customers_cashback_used}</>
                  )}
                </div>
                {/* <span
                  style={{
                    marginLeft: "-5px",
                    color:
                      homeStats?.total_order_through_wallet_coupon_growth_rate <
                      0
                        ? "red"
                        : homeStats?.total_order_through_wallet_coupon_growth_rate ==
                          0
                        ? "black"
                        : "#90ee90",
                    fontSize: "15px"
                  }}
                >
                  {homeStats?.total_spin_wheels_played_growth_rate || 0}%
                </span> */}
              </Typography>
              <Typography color="primary">
                <span className={classes.word}>
                  customers have used wallet points
                </span>
              </Typography>
            </div>
          </Card>
          
        </div>
      </Grid>
    </Container>
  );
};
HomeStatisticsCard.displayName = "HomeStatisticsCard";
export default HomeStatisticsCard;
