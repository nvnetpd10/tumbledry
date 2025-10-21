import arrowDown from "@assets/images/arrow-down.svg";
import arrowUp from "@assets/images/arrow-up.svg";
import { CircularProgress, Link, Typography } from "@material-ui/core";
import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import { makeStyles } from "@material-ui/core/styles";

import moment, { Moment } from "moment-timezone";
import { DateRange } from "../../DateRangeSelector/DateRangeSelector";
// import { makeStyles, withStyles } from "@material-ui/core/styles";
// import TableBody from "@material-ui/core/TableBody";
// import TableCell from "@material-ui/core/TableCell";
// import TableFooter from "@material-ui/core/TableFooter";
// import TableHead from "@material-ui/core/TableHead";
// import TableRow from "@material-ui/core/TableRow";
import { ANALYTICS_BASE_URL } from "@saleor/AnalyticsSection/config";
import {
  analyticsReportDetailsPageNew,
  AnalyticsUrlQueryParams
} from "@saleor/AnalyticsSection/url";
import Container from "@saleor/components/Container";
import PageHeader from "@saleor/components/PageHeader/PageHeader";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
// import TableCellHeader from "@saleor/components/TableCellHeader";
import useNavigator from "@saleor/hooks/useNavigator";
import { useWindowWidth } from "@saleor/hooks/useWindowWidth";
import { sectionNames } from "@saleor/intl";
import { maybe, renderCollection } from "@saleor/misc";
import { orderListUrl } from "@saleor/orders/urls";
import axios from "axios";
import classNames from "classnames";
import parseJSON from "date-fns/parseJSON";
import React, { useEffect, useState } from "react";
import SVG from "react-inlinesvg";
import { FormattedMessage, useIntl } from "react-intl";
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

// import { ResponsiveContainer } from "recharts/types/component/ResponsiveContainer";
// import { LineChart, CartesianGrid, XAxis, YAxis, Legend, Line ,  ResponsiveContainer} from "recharts";

import { parseJwt } from "../../auth/utils";
import {
  DATE_FORMAT_OPTIONS,
  getDateRange,
  getFormattedDate,
  setDefaultSelectedDateRange,
  useStylesReport
} from "../../AnalyticsSection/utils";
import { useShopMeta } from "../../shopMeta/queries";
import { getMetaDataValue, parseJson } from "../../misc";
import {
  globalSearchList,
  updatedGlobalSearchList
} from "../../components/GlobalSearch/queries";
import CashbackDiscountPercentage from "../CashbackDiscountPercentage";
import SingleDateRangeSelector from "../SingleDateRangeSelector";
import AvgCashbackCreditPerOrder from "../AvgCashbackCreditPerOrder";
import AmountCashbackCredited from "../AmountCashbackCredited";
import AmountCashbackUsed from "../AmountCashbackUsed";
import NumberOfCustomerUsingCashback from "../NumberOfCustomerUsingCashback";
import NumberOfCustomerCashbackCredited from "../NumberOfCustomerCashbackCredited";

interface IAnalyticsReportViewProps {
  selectedEndDate: Date;
  selectedStartDate: Date;
  selectedDateRangeString: string;
  loading: boolean;
  baseUrl: string;
  clientId: string;
  params: AnalyticsUrlQueryParams;
}
interface AnalyticsDataTrackerProps {
  params: AnalyticsUrlQueryParams;
  // analyticsDefaultDate: any;
}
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

export const DEFAULT_DATA: AnalyticsData = {
  status: "",
  cashback_credited_dataInSelectedDateRange: 0,
  cashback_used_dataInSelectedDateRange: 0,
  customers_using_cashback_dataInSelectedDateRange: 0,
  customer_cashback_credited_dataInSelectedDateRange: 0,
  cashback_discount_percentage_dataInSelectedDateRange: 0,
  avg_cashback_credit_dataInSelectedDateRange: 0,
  daily_cashback_credited: [],
  daily_amount_cashback_used: [],
  daily_customers_using_cashback: [],
  daily_customer_cashback_credited: [],
  daily_discount_percentage: [],
  daily_avg_cashback_credit: []
};
const useStyles = makeStyles(
  theme => ({
    analyticsCardContainer: {
      display: "flex",
      // gap:9,
      flex: "1 1 33.33%",
      // display: "flex",
      // flexDirection: "row",
      // flexWrap: "wrap",
      // justifyContent: "space-between"
      "@media (max-width: 1200px)": {
        flexDirection: "column"
      }
    },
    analyticsCardColumn: {
      // width: "390px",
      display: "flex",
      flexDirection: "column",
      // gap: 10,
      flex: "1"

      // flexDirection: "column"
    },
    dateCityContainer: {
      display: "flex",
      justifyContent: "space-between",
      padding: theme.spacing(0, 1),
      flexWrap: "wrap"
    },
    city: {
      width: 200
    }
  }),
  { name: "AnalyticsDataTracker" }
);
export const CashbackAnalytics: React.FC<AnalyticsDataTrackerProps> = props => {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>(
    DEFAULT_DATA
  );
  const [loading, setLoading] = useState(false);
  const [showPicker1, setShowPicker1] = useState(false);
  const defaultSelectedDateRange = setDefaultSelectedDateRange();
  const { data } = useShopMeta({
    displayLoader: true
  });
  const metaData: any = data?.shopmeta?.edges[0]?.node?.metadata;
  const navItemMeta = getMetaDataValue(metaData, "cashback_analytics");
  const finalMetaData = parseJson(navItemMeta);

  const globalSearchQuery =
    finalMetaData?.hideBlogs === true
      ? globalSearchList
      : updatedGlobalSearchList;

  const { baseUrl, clientId, params } = props;
  const DEFAULT_DATE_RANGE: DateRange = {
    startDate: params?.startDate
      ? new Date(params?.startDate)
      : defaultSelectedDateRange?.startDate || new Date(),
    endDate: params?.startDate
      ? new Date(params?.endDate)
      : defaultSelectedDateRange?.endDate || new Date()
  };

  const [selectedDate, setSelectedDate] = useState<DateRange>(
    DEFAULT_DATE_RANGE
  );
  const selectedDateRangeString = getDateRange(
    selectedDate?.startDate,
    selectedDate?.endDate,
    DATE_FORMAT_OPTIONS?.Type_2
  );
  const intl = useIntl();
  const [width] = useWindowWidth();
  const navigate = useNavigator();
  const classes = useStyles(props);
  const baseUrl2 = "https://farzitracker.farziengineer.co";

  const token = localStorage.getItem("auth");
  const tokenid = parseJwt(token)?.client_id;

  useEffect(() => {
    if (tokenid) {
      setLoading(true);
      const startDate = getFormattedDate(
        selectedDate.startDate,
        DATE_FORMAT_OPTIONS?.Type_1
      );
      const endDate = getFormattedDate(
        selectedDate.endDate,
        DATE_FORMAT_OPTIONS?.Type_1
      );

      // console.log((`${baseUrl}/cashback-analytics-detail?client_id=${clientId}&start_date=${startDate}&end_date=${endDate}`))
      // const dataReq = axios?.CancelToken?.sourc
      axios
        .get(
          `${baseUrl2}/farzione/cashback-analytics-detail?client_id=${tokenid}&start_date=${startDate}&end_date=${endDate}`,
          {
            // cancelToken: dataReq?.token,
          }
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
    }
  }, [selectedDate.startDate, selectedDate.endDate, clientId]);

  return (
    <>
      <Container>
        <PageHeader
          title={intl.formatMessage(sectionNames.cashbackanalytics)}
        ></PageHeader>
        <div>
          <>
            <SingleDateRangeSelector
              selectDate={selectedDate}
              setSelectedDate={date => {
                setSelectedDate(date);
                setShowPicker1(false);
              }}
              selectedOpen={showPicker1}
              selectedToggle={() => setShowPicker1(prev => !prev)}
            />
            <div className={classes.analyticsCardContainer}>
              <div className={classes.analyticsCardColumn}>
                <NumberOfCustomerCashbackCredited
                  selectedEndDate={selectedDate?.endDate}
                  selectedStartDate={selectedDate?.startDate}
                  analyticsData={analyticsData}
                  loading={loading}
                  selectedDateRangeString={selectedDateRangeString}
                />
                <NumberOfCustomerUsingCashback
                  selectedEndDate={selectedDate?.endDate}
                  selectedStartDate={selectedDate?.startDate}
                  analyticsData={analyticsData}
                  loading={loading}
                  selectedDateRangeString={selectedDateRangeString}
                />
              </div>
              <div className={classes.analyticsCardColumn}>
                <AmountCashbackCredited
                  selectedEndDate={selectedDate?.endDate}
                  selectedStartDate={selectedDate?.startDate}
                  analyticsData={analyticsData}
                  loading={loading}
                  selectedDateRangeString={selectedDateRangeString}
                />
                <AmountCashbackUsed
                  selectedEndDate={selectedDate?.endDate}
                  selectedStartDate={selectedDate?.startDate}
                  analyticsData={analyticsData}
                  loading={loading}
                  selectedDateRangeString={selectedDateRangeString}
                />
              </div>
              <div className={classes.analyticsCardColumn}>
                <AvgCashbackCreditPerOrder
                  selectedEndDate={selectedDate?.endDate}
                  selectedStartDate={selectedDate?.startDate}
                  analyticsData={analyticsData}
                  loading={loading}
                  selectedDateRangeString={selectedDateRangeString}
                />
                <CashbackDiscountPercentage
                  selectedEndDate={selectedDate?.endDate}
                  selectedStartDate={selectedDate?.startDate}
                  analyticsData={analyticsData}
                  loading={loading}
                  selectedDateRangeString={selectedDateRangeString}
                />
              </div>
            </div>
          </>
        </div>
      </Container>
    </>
  );
};

CashbackAnalytics.displayName = "CashbackAnalytics";
export default CashbackAnalytics;
