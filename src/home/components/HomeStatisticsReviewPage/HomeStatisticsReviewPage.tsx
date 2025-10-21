import { makeStyles } from "@material-ui/core/styles";
import { ANALYTICS_BASE_URL } from "@saleor/AnalyticsSection/config";
import {
  analyticsReportDetailsPageNew,
  AnalyticsReportListUrlQueryParams,
  analyticsUrl,
  AnalyticsUrlQueryParams
} from "@saleor/AnalyticsSection/url";
import AppHeader from "@saleor/components/AppHeader";
import Container from "@saleor/components/Container";
import PageHeader from "@saleor/components/PageHeader/PageHeader";
import useNavigator from "@saleor/hooks/useNavigator";
import useShop from "@saleor/hooks/useShop";
import { sectionNames } from "@saleor/intl";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useIntl } from "react-intl";
import { useParams } from "react-router";

import {
  DATE_FORMAT_OPTIONS,
  getDateRange,
  getFormattedDate,
  setDefaultComparisonDateRange,
  setDefaultSelectedDateRange
} from "../../utils";
// import DateRangeSelector, {
//   DateRange
// } from "../DateRangeSelector/DateRangeSelector";
// import { AnalyticsReportViewTotalSales } from "./AnalyticsReportView/AnalyticsReportViewTotalSales";
import { parseJwt } from "@saleor/auth/utils";
import { homestatisticsUrl, HomeStatisticsUrlQueryParams } from "../../url";
import HomeStatisticsReviewTotalSales from "./HomeStatisticsReview/HomeStatisticsReviewTotalSales";
import DateRangeSelector, { DateRange } from "../../../AnalyticsSection/components/DateRangeSelector/DateRangeSelector";
import HomeStatisticsReviewEmailSent from "./HomeStatisticsReviewEmail/HomeStatisticsReviewEmailSent";
import HomeStatisticsReviewQaReceived from "./HomeStatisticsQaReceived/HomeStatisticsReviewQaReceived";
import HomeStatisticsReviewAverageRating from "./HomeStatisticsAverageReview/HomeStatisticsReviewAverageRating";
interface AnalyticsReportPageProps {
  params: HomeStatisticsUrlQueryParams;
  id: string;
}

const useStyles = makeStyles(
  theme => ({
    analyticsCardContainer: {
      display: "flex",
      gap: 9,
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
      gap: 10,
      flex: "1"
      // flexDirection: "column"
    }
  }),
  { name: "HomeStatisticsReviewPage" }
);

interface GraphicalData {
  round: string;
  avg_order_amount: string;
  count: string;
  date: string;
}
export interface HomeStatisticsData {
  status: string;
  dataForSelectedDateRange: number;
  dataForComparisionDateRange: number;
  growthRate: string;
  dataForSelectedDateWise: GraphicalData[];
  dataForComaparisionDateWise: GraphicalData[];
  growthRateOrdersCount: string;
  dataForSelectedDateRangeCountOrdersCount: number;
  dataForComparisionDateRangeOrdersCount: number;
  dataForSelectedDateRangeCountAvgOrdersAmount: number;
  dataForComparisionDateRangeAvgOrdersAmount: number;
  growthRateAvgOrdersAmount: string;
}

const DEFAULT_DATA: HomeStatisticsData = {
  status: "",
  dataForComaparisionDateWise: [],
  dataForSelectedDateRangeCountOrdersCount: 0,
  dataForComparisionDateRangeOrdersCount: 0,
  dataForComparisionDateRange: 0,
  dataForSelectedDateRange: 0,
  dataForSelectedDateWise: [],
  growthRate: "0",
  growthRateOrdersCount: "0",
  dataForComparisionDateRangeAvgOrdersAmount: 0,
  dataForSelectedDateRangeCountAvgOrdersAmount: 0,
  growthRateAvgOrdersAmount: "0"
};

interface HomeStatisticsReportViewProps {
  selectedEndDate: Date;
  selectedStartDate: Date;
  comparisonEndDate: Date;
  comparisonStartDate: Date;
  analyticsData: HomeStatisticsData;
  selectedDateRangeString: string;
  comparisonDateRangeString: string;
  loading: boolean;
  id: string;
  baseUrl: string;
  clientId: string;
  params: HomeStatisticsUrlQueryParams;
}

const HomestatisticsReportView: React.FC<HomeStatisticsReportViewProps> = props => {
  console.log("id" , props.id)
  switch (props?.id) {
  
    case "total-sales": {
      return <HomeStatisticsReviewTotalSales {...props} />;
    }
    case "email-sent": {
      return <HomeStatisticsReviewEmailSent {...props} />;
    }
    case "qa-received": {
      return <HomeStatisticsReviewQaReceived {...props} />;
    }
    case "average-rating": {
      return <HomeStatisticsReviewAverageRating {...props} />;
    }
    // case "total-sessions": {
    //   return <AnalyticsReportViewTotalSessions {...props} />;
    // }
    // case "total-cancelled-orders": {
    //   return <AnalyticsReportViewTotalCancelledOrders {...props} />;
    // }
    // case "total-sales-by-voucher": {
    //   return <AnalyticsReportViewTotalSalesByVoucher {...props} />;
    // }
    // case "top-cities": {
    //   return <AnalyticsReportViewTopCities {...props} />;
    // }
    // case "top-products": {
    //   return <AnalyticsReportViewTopProducts {...props} />;
    // }
    // case "top-vouchers-used": {
    //   return <AnalyticsReportViewTopVouchers {...props} />;
    // }
    // case "top-utm-sources": {
    //   return <AnalyticsReportViewTopUTMSource {...props} />;
    // }
    // case "top-utm-medium": {
    //   return <AnalyticsReportViewTopUTMMedium {...props} />;
    // }
    // case "conversions": {
    //   return <AnalyticsReportViewConversions {...props} />;
    // }
    // case "sessions-by-location": {
    //   return <AnalyticsReportViewSessionsByLocation {...props} />;
    // }
    // case "sessions-by-device-type": {
    //   return <AnalyticsReportViewSessionsByDeviceType {...props} />;
    // }
    // case "returning-customer-rate": {
    //   return <AnalyticsReportViewReturningCustomer {...props} />;
    // }
    // case "returning-customer-sale": {
    //   return <AnalyticsReportViewReturningCustomerSale {...props} />;
    // }
    default: {
      return <HomeStatisticsReviewTotalSales {...props} />;
    }
  }
};

export const HomeStatisticsReviewPage: React.FC<AnalyticsReportPageProps> = props => {
  
  const shop = useShop();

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
    clientId = "plixlifefc";
  }
  // if(clientId === "plixlifefc"){
  //     baseUrl = "https://farzitracker.farziengineer.co"
  //   }
  const { params } = props;

  const defaultSelectedDateRange = setDefaultSelectedDateRange();
  const defaultComparisonDateRange = setDefaultComparisonDateRange();

  const DEFAULT_DATE_RANGE: DateRange = {
    startDate: params?.startDate
      ? new Date(params?.startDate)
      : defaultSelectedDateRange?.startDate || new Date(),
    endDate: params?.startDate
      ? new Date(params?.endDate)
      : defaultSelectedDateRange?.endDate || new Date()
  };

  const DEFAULT_COMP_DATE_RANGE: DateRange = {
    startDate: params?.comparisonStartDate
      ? new Date(params?.comparisonStartDate)
      : defaultComparisonDateRange?.startDate || new Date(),
    endDate: params?.comparisonEndDate
      ? new Date(params?.comparisonEndDate)
      : defaultComparisonDateRange?.endDate || new Date()
  };

  const navigate = useNavigator();
  const handleBack = () => navigate(homestatisticsUrl(params));
  const intl = useIntl();
  const [analyticsData, setAnalyticsData] = useState<HomeStatisticsData>(
    DEFAULT_DATA
  );
  const classes = useStyles(props);
  const [selectedDate, setSelectedDate] = useState<DateRange>(
    DEFAULT_DATE_RANGE
  );
  const [comparisonDate, setComparisonDate] = useState<DateRange>(
    DEFAULT_COMP_DATE_RANGE
  );
  const [showPicker1, setShowPicker1] = useState(false);
  const [showPicker2, setShowPicker2] = useState(false);
  const [loading, setLoading] = useState(false);
  const selectedDateRangeString = getDateRange(
    selectedDate?.startDate,
    selectedDate?.endDate,
    DATE_FORMAT_OPTIONS?.Type_2
  );
  const comparisonDateRangeString = getDateRange(
    comparisonDate?.startDate,
    comparisonDate?.endDate,
    DATE_FORMAT_OPTIONS?.Type_2
  );

  // useEffect(() => {
  //   navigate(
  //     HomeStatisticsReviewReportDetailsPageNew(props?.id, {
  //       startDate: getFormattedDate(
  //         selectedDate?.startDate,
  //         DATE_FORMAT_OPTIONS?.Type_1
  //       ),
  //       endDate: getFormattedDate(
  //         selectedDate?.endDate,
  //         DATE_FORMAT_OPTIONS?.Type_1
  //       ),
  //       comparisonStartDate: getFormattedDate(
  //         comparisonDate?.startDate,
  //         DATE_FORMAT_OPTIONS?.Type_1
  //       ),
  //       comparisonEndDate: getFormattedDate(
  //         comparisonDate?.endDate,
  //         DATE_FORMAT_OPTIONS?.Type_1
  //       )
  //     })
  //   );
  // }, [
  //   selectedDate?.startDate,
  //   selectedDate?.endDate,
  //   comparisonDate?.startDate,
  //   comparisonDate?.endDate
  // ]);

  // useEffect(() => {
  //   if (clientId) {
  //     setLoading(true);
  //     const startDate = getFormattedDate(
  //       selectedDate?.startDate,
  //       DATE_FORMAT_OPTIONS?.Type_1
  //     );
  //     const endDate = getFormattedDate(
  //       selectedDate?.endDate,
  //       DATE_FORMAT_OPTIONS?.Type_1
  //     );
  //     const comparisonStartDate = getFormattedDate(
  //       comparisonDate?.startDate,
  //       DATE_FORMAT_OPTIONS?.Type_1
  //     );
  //     const comparisonEndDate = getFormattedDate(
  //       comparisonDate?.endDate,
  //       DATE_FORMAT_OPTIONS?.Type_1
  //     );

  //     // const dataReq = axios?.CancelToken?.source();
  //     axios
  //       .get(
  //         `${baseUrl}/total-sales?client_id=${clientId}&start_date=${startDate}&end_date=${endDate}&comparision_start_date=${comparisonStartDate}&comparision_end_date=${comparisonEndDate}`,
  //         {
  //           // cancelToken: dataReq?.token,
  //         }
  //       )
  //       .then(response => {
  //         const responseData: HomeStatisticsData = response?.data;
  //         if (responseData?.status === "success") {
  //           setAnalyticsData(responseData);
  //           setLoading(false);
  //         }
  //       })
  //       .catch(err => {
  //         console.error("Analytics Total sales API Error --> ", err);
  //         setLoading(false);
  //       });
  //   }

  //   // return () => dataReq?.cancel();
  // }, [
  //   selectedDate?.startDate,
  //   selectedDate?.endDate,
  //   comparisonDate?.startDate,
  //   comparisonDate?.endDate,
  //   clientId
  // ]);

  return (
    <>
      <Container>
        {/* <AppHeader onBack={handleBack}>
          {intl.formatMessage(sectionNames.analytics)}
        </AppHeader> */}
        <PageHeader
          title={intl.formatMessage(sectionNames.analytics)}
        ></PageHeader>
        <div>
          <DateRangeSelector
            selectDate={selectedDate}
            setSelectedDate={date => {
              setSelectedDate(date);
              setShowPicker1(false);
            }}
            comparisonDate={comparisonDate}
            setComparisionDate={date => {
              setComparisonDate(date);
              setShowPicker2(false);
            }}
            selectedOpen={showPicker1}
            selectedToggle={() => setShowPicker1(prev => !prev)}
            comparisonToggle={() => setShowPicker2(prev => !prev)}
            comparisonOpen={showPicker2}
          />
        </div>
        <div>
          <HomestatisticsReportView
            selectedEndDate={selectedDate?.endDate}
            selectedStartDate={selectedDate?.startDate}
            comparisonEndDate={comparisonDate?.endDate}
            comparisonStartDate={comparisonDate?.startDate}
            analyticsData={analyticsData}
            selectedDateRangeString={selectedDateRangeString}
            comparisonDateRangeString={comparisonDateRangeString}
            loading={loading}
            id={props?.id}
            baseUrl={baseUrl}
            params={params}
            clientId={clientId}
          />
        </div>
      </Container>
    </>
  );
};

HomeStatisticsReviewPage.displayName = "HomeStatisticsReviewPage";
export default HomeStatisticsReviewPage;
