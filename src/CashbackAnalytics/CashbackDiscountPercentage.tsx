import arrowDown from "@assets/images/arrow-down.svg";
import arrowUp from "@assets/images/arrow-up.svg";
import { CircularProgress, Link, Typography } from "@material-ui/core";
import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import { makeStyles, withStyles } from "@material-ui/core/styles";
// import { ANALYTICS_BASE_URL } from "@saleor/AnalyticsSection/config";
// import { analyticsReportDetailsPageNew } from "@saleor/AnalyticsSection/url";
import Skeleton from "@saleor/components/Skeleton";
import useNavigator from "@saleor/hooks/useNavigator";
import { useWindowWidth } from "@saleor/hooks/useWindowWidth";
import { maybe } from "@saleor/misc";
import axios from "axios";
import classNames from "classnames";
import moment from "moment-timezone";
import React, { useEffect, useState } from "react";
import SVG from "react-inlinesvg";
import { useIntl } from "react-intl";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import {
  DATE_FORMAT_OPTIONS,
  getFormattedDate,
  largeScreen,
  useStyles
} from "../AnalyticsSection/utils";
import CustomToolTipLineGraphDaily from "../AnalyticsSection/components/AnalyticsDataTracker/CustomToolTipLineGraphDaily";
import { cashbackanalyticsReportDetailsPageNew } from "./urls";

// import { DATE_FORMAT_OPTIONS, getFormattedDate, getGrowthRate, largeScreen, useStyles } from "../../../../utils";
// import CustomToolTipLineGraphDaily from "../../../AnalyticsDataTracker/CustomToolTipLineGraphDaily"

export interface AnalyticsData {
  status: "";
  cashback_credited_dataInSelectedDateRange: 0;
  cashback_used_dataInSelectedDateRange: 0;
  customers_using_cashback_dataInSelectedDateRange: 0;
  customer_cashback_credited_dataInSelectedDateRange: 0;
  cashback_discount_percentage_dataInSelectedDateRange: 0;
  avg_cashback_credit_dataInSelectedDateRange: 0;
  daily_cashback_credited: [];
  daily_amount_cashback_used: [];
  daily_customers_using_cashback: [];
  daily_customer_cashback_credited: [];
  daily_discount_percentage: [];
  daily_avg_cashback_credit: [];
}

interface IAnalyticsReportViewProps {
  selectedEndDate: Date;
  selectedStartDate: Date;
  analyticsData: AnalyticsData;
  loading: boolean;
  selectedDateRangeString: string;
}

export const CashbackDiscountPercentage: React.FC<IAnalyticsReportViewProps> = props => {
  const {
    loading,
    analyticsData,
    selectedDateRangeString,
    selectedStartDate,
    selectedEndDate
  } = props;
  const intl = useIntl();
  const [width] = useWindowWidth();
  const navigate = useNavigator();
  const classes = useStyles(props);

  let YMax = Number.MIN_VALUE;
  let YMin = Number.MAX_VALUE;
  const setArray = () => {
    const graphData = [];
    const arrayData = analyticsData?.daily_discount_percentage?.forEach(
      (selectedData, idx) => {
        // if (graphData.filter(data => data?.name === moment.utc(selectedData?.date,"YYYY-MM-DD\THH:mm:ss\Z").format("DD MMM")).length === 0) {
        if (parseFloat(selectedData?.discount_percentage, 10) > YMax) {
          YMax = parseFloat(selectedData?.discount_percentage, 10);
        }
        if (parseFloat(selectedData?.discount_percentage, 10) < YMin) {
          YMin = parseFloat(selectedData?.discount_percentage, 10);
        }

        const obj = {
          name: moment
            .utc(selectedData?.date, "YYYY-MM-DDTHH:mm:ssZ")
            .format("DD MMM, YY")
        };
        obj[selectedDateRangeString] = selectedData?.discount_percentage;
        graphData.push(obj);
        //   }
      }
    );
    // })
    return graphData;
  };
  return (
    <>
      <Card className={classes.cardSpacing}>
        <CardContent className={classes.cardContent}>
          <div className={classes.cardRow}>
            <div>
              <Typography className={classes.cardTitle} variant="subtitle1">
                Cashback Discount Percentage
              </Typography>
              <></>
            </div>
            {/* <div>
              <Link
                underline="none"
                component="button"
                variant="body2"
                onClick={() => {
                  const startDateFormatted = getFormattedDate(
                    selectedStartDate,
                    DATE_FORMAT_OPTIONS?.Type_1
                  );
                  const endDateFormatted = getFormattedDate(
                    selectedEndDate,
                    DATE_FORMAT_OPTIONS?.Type_1
                  );
                  navigate(
                    cashbackanalyticsReportDetailsPageNew(
                      "cashback-discount-percentage",
                      {
                        startDate: startDateFormatted,
                        endDate: endDateFormatted
                      }
                    ),
                    false,
                    true
                  );
                }}
                className={classes.cardLinkBtn}
              >
                View Report
              </Link>
            </div> */}
          </div>
          <div className={classes.cardRow}>
            <div className={classes.dataValContainer}>
              {loading ? (
                <>
                  <Skeleton className={classes.skeletonLoader} />
                </>
              ) : (
                <>
                  {parseFloat(
                    analyticsData?.cashback_discount_percentage_dataInSelectedDateRange
                  )}
                  %
                </>
              )}
            </div>
          </div>
          <div className={classes.graphWapper}>
            {loading ? (
              <>
                <div className={classes.loader}>
                  <CircularProgress size={50} />
                </div>
              </>
            ) : (
              <>
                <ResponsiveContainer width={300} height="100%" aspect={1}>
                  <LineChart
                    width={width < largeScreen ? 700 : 300}
                    height={300}
                    data={setArray()}
                    margin={{
                      top: 5,
                      right: 5,
                      left: 0,
                      bottom: 5
                    }}
                  >
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis
                      hide
                      dataKey={selectedDateRangeString}
                      type="number"
                      domain={[0, YMax + 50]}
                      allowDataOverflow={false}
                      interval={1}
                      //  tickCount={10}
                    />
                    <Tooltip
                      content={
                        <CustomToolTipLineGraphDaily customTitle="Cashback Discount Percentage" />
                      }
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey={selectedDateRangeString}
                      stroke="#605CDB"
                      strokeWidth={2}
                      dot={false}
                      // strokeDasharray="5 5"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </>
  );
};

CashbackDiscountPercentage.displayName = "CashbackDiscountPercentage";
export default CashbackDiscountPercentage;
