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


import AnalyticsCard from "../AnalyticsDynamicCard/AnalyticsDynamicCard";
import  {
  DateRange
} from "../DateRangeSelector/DateRangeSelector";
import { parseJwt } from "@saleor/auth/utils";
import { cashbackanalyticsReportDetailsPageNew, cashbackanalyticsUrl } from "../urls";
import SingleDateRangeSelector from "../SingleDateRangeSelector";
import { setDefaultSelectedDateRange, setDefaultComparisonDateRange, getDateRange, DATE_FORMAT_OPTIONS, getFormattedDate } from "../../AnalyticsSection/utils";
import ReportViewCustomerCashbackCredited from "./CashbackAnalyticsViewReport/ReportViewCustomerCashbackCredited";
import DateRangeSelector from "../../AnalyticsSection/components/DateRangeSelector/DateRangeSelector";
import ReportViewCustomerUsingCashback from "./CashbackAnalyticsViewReport/ReportViewCustomerUsingCashback";
import ReportViewAmountCashbackCredited from "./CashbackAnalyticsViewReport/ReportViewAmountCashbackCredited";
import ReportViewAmountCashbackUsed from "./CashbackAnalyticsViewReport/ReportViewAmountCashbackUsed";
import ReportViewAveageCashbackCreditPerOrder from "./CashbackAnalyticsViewReport/ReportViewAverageCashbackCreditPerOrder";
import ReportViewAmountCashbackDiscountPercentage from "./CashbackAnalyticsViewReport/ReportViewAmountCashbackDiscountPercentage";

interface CashbackAnalyticsReportPageProps {
  params: AnalyticsUrlQueryParams;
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
  { name: "CashbackAnalyticsReportPage" }
);

interface GraphicalData {
  round: string;
  avg_order_amount: string;
  count: string;
  date: string;
}
interface AnalyticsData {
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

const DEFAULT_DATA: AnalyticsData = {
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

export interface AnalyticsReportViewProps {
  selectedEndDate: Date;
  selectedStartDate: Date;
  comparisonEndDate: Date;
  comparisonStartDate: Date;
  analyticsData: AnalyticsData;
  selectedDateRangeString: string;
  comparisonDateRangeString: string;
  loading: boolean;
  id: string;
  baseUrl: string;
  clientId: string;
  params: AnalyticsUrlQueryParams;
}

const CashbackAnalyticsReportView: React.FC<AnalyticsReportViewProps> = props => {
  switch (props?.id) {
    case "number-customer-cashback-credited": {
      return <ReportViewCustomerCashbackCredited {...props} />;
    }
    case "number-customer-using-cashback": {
      return <ReportViewCustomerUsingCashback {...props} />;
    }
    case "amount-cashback-credited": {
      return <ReportViewAmountCashbackCredited {...props} />;
    }
    case "amount-cashback-used": {
      return <ReportViewAmountCashbackUsed {...props} />;
    }
    case "avg-cashback-credited-per-order": {
      return <ReportViewAveageCashbackCreditPerOrder {...props} />;
    }
    case "cashback-discount-percentage": {
      return <ReportViewAmountCashbackDiscountPercentage {...props} />;
    }
    default: {
      return <ReportViewCustomerCashbackCredited {...props} />;
    }
  }
};

export const CashbackAnalyticsReportPage: React.FC<CashbackAnalyticsReportPageProps> = props => {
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

  const tokenid = parseJwt(token)?.client_id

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
  const handleBack = () => navigate(cashbackanalyticsUrl(params));
  const intl = useIntl();
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>(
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

  useEffect(() => {
    navigate(
      cashbackanalyticsReportDetailsPageNew(props?.id, {
        startDate: getFormattedDate(
          selectedDate?.startDate,
          DATE_FORMAT_OPTIONS?.Type_1
        ),
        endDate: getFormattedDate(
          selectedDate?.endDate,
          DATE_FORMAT_OPTIONS?.Type_1
        )
      })
    );
  }, [
    selectedDate?.startDate,
    selectedDate?.endDate
  ]);

  useEffect(() => {
    if (tokenid) {
      setLoading(true);
      const startDate = getFormattedDate(
        selectedDate?.startDate,
        DATE_FORMAT_OPTIONS?.Type_1
      );
      const endDate = getFormattedDate(
        selectedDate?.endDate,
        DATE_FORMAT_OPTIONS?.Type_1
      );
      const comparisonStartDate = getFormattedDate(
        comparisonDate?.startDate,
        DATE_FORMAT_OPTIONS?.Type_1
      );
      const comparisonEndDate = getFormattedDate(
        comparisonDate?.endDate,
        DATE_FORMAT_OPTIONS?.Type_1
      );


      // console.log((`${baseUrl}/cashback-analytics-detail?client_id=${clientId}&start_date=${startDate}&end_date=${endDate}`))
      // const dataReq = axios?.CancelToken?.sourc
      axios
        .get(
          `${baseUrl}/farzione/cashback-analytics-detail?client_id=${tokenid}&start_date=${startDate}&end_date=${endDate}`,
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
  }, [selectedDate?.startDate, selectedDate?.endDate, tokenid]);

  return (
    <>
      <Container>
        <AppHeader onBack={handleBack}>
          {intl.formatMessage(sectionNames.cashbackanalytics)}
        </AppHeader>
        <PageHeader
          title={intl.formatMessage(sectionNames.cashbackanalytics)}
        ></PageHeader>
        <div>
           <SingleDateRangeSelector
              selectDate={selectedDate}
              setSelectedDate={date => {
                setSelectedDate(date);
                setShowPicker1(false);
              }}
              selectedOpen={showPicker1}
              selectedToggle={() => setShowPicker1(prev => !prev)}
            />
            {/* <DateRangeSelector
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
          /> */}
        </div>
        <div>
          <CashbackAnalyticsReportView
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
            clientId={tokenid}
          />
        </div>
      </Container>
    </>
  );
};

CashbackAnalyticsReportPage.displayName = "CashbackAnalyticsReportPage";
export default CashbackAnalyticsReportPage;
