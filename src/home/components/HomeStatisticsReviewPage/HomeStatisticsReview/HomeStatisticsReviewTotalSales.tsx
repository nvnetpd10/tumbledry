import React, { useEffect, useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { makeStyles, withStyles } from "@material-ui/core/styles";
import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import axios from "axios";
import { ANALYTICS_BASE_URL } from "@saleor/AnalyticsSection/config";
import { CircularProgress, Link, Typography } from "@material-ui/core";
import { maybe, renderCollection } from "@saleor/misc";
import { Area, AreaChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import moment from "moment-timezone";
import { getGrowthRate, largeScreen, setDefaultComparisonDateRange, setDefaultSelectedDateRange, useStyles, useStylesReport } from "../../../utils";
import arrowDown from "@assets/images/arrow-down.svg";
import arrowUp from "@assets/images/arrow-up.svg";
import classNames from "classnames";
import SVG from "react-inlinesvg";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableFooter from "@material-ui/core/TableFooter";
import TableRow from "@material-ui/core/TableRow";
import Skeleton from "@saleor/components/Skeleton";
import { useWindowWidth } from "@saleor/hooks/useWindowWidth";
import useNavigator from "@saleor/hooks/useNavigator";
import { analyticsReportDetailsPageNew } from "@saleor/AnalyticsSection/url";
import ResponsiveTable from "@saleor/components/ResponsiveTable";

import { AnalyticsData } from "../../AnalyticsDataTracker/AnalyticsDataTracker";
import TableHead from "@material-ui/core/TableHead";
import TableCellHeader from "@saleor/components/TableCellHeader";
import AnalyticsOrderSalesTable, { HomeStatisticsTable } from "../../HomeStatisticsTable/HomeStatisticsTable";
import CustomToolTipLineGraphDaily from "../../AnalyticsDataTracker/CustomToolTipLineGraphDaily";
import { HomeStatisticsData } from "../HomeStatisticsReviewPage";
import { HomeStatisticsQueryParams } from "../../../url";
import { DateRange } from "materialui-daterange-picker";
import DateRangeSelector from "../../../../AnalyticsSection/components/DateRangeSelector/DateRangeSelector";

  interface HomeStatisticsReviewTotalSalesProps {
    selectedEndDate: Date;
    selectedStartDate: Date;
    comparisonEndDate: Date;
    comparisonStartDate: Date;
    analyticsData: HomeStatisticsData;
    selectedDateRangeString: string;
    comparisonDateRangeString: string;
    loading: boolean;
    params: HomeStatisticsQueryParams;
}


export const HomeStatisticsReviewTotalSales: React.FC<HomeStatisticsReviewTotalSalesProps> = props => {

    const { loading, analyticsData, comparisonDateRangeString, selectedDateRangeString, params } = props;
    const intl = useIntl()
    const [  width ] = useWindowWidth();
    const navigate = useNavigator();
    const classes = useStylesReport(props);
    const percentChange = getGrowthRate(analyticsData?.growthRate);
    let YMax = Number.MIN_VALUE;
    let YMin = Number.MAX_VALUE;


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

    const [showPicker1, setShowPicker1] = useState(false);
    const [showPicker2, setShowPicker2] = useState(false);

    const [selectedDate, setSelectedDate] = useState<DateRange>(
      DEFAULT_DATE_RANGE
    );
    const [comparisonDate, setComparisonDate] = useState<DateRange>(
      DEFAULT_COMP_DATE_RANGE
    );


    const setArray = () => {

        let graphData = [];
        // analyticsData?.dataForComaparisionDateWise?.forEach(comparisonData => {
            // const arrayData = analyticsData?.dataForSelectedDateWise?.forEach((selectedData, idx) => {
                
            //     // if (graphData.filter(data => data?.name === moment.utc(selectedData?.date,"YYYY-MM-DD\THH:mm:ss\Z").format("DD MMM")).length === 0) {
            //       if(parseInt(selectedData?.round,10) > YMax){
            //         YMax = parseInt(selectedData?.round,10);
            //     }
            //     if(parseInt(selectedData?.round,10) < YMin){
            //       YMin = parseInt(selectedData?.round,10);
            //     }
            //     if(parseInt(analyticsData?.dataForComaparisionDateWise[idx]?.round, 10) > YMax){
            //       YMax = parseInt(analyticsData?.dataForComaparisionDateWise[idx]?.round, 10)
            //  }
            //  if(parseInt(analyticsData?.dataForComaparisionDateWise[idx]?.round, 10) < YMin){
            //       YMin = parseInt(analyticsData?.dataForComaparisionDateWise[idx]?.round, 10)
            //  }
                    
            //         const obj = {
            //             "name": moment.utc(selectedData?.date,"YYYY-MM-DD\THH:mm:ss\Z").format("DD MMM, YY"),
            //             amount: selectedData?.round,
            //         }
            //         obj[comparisonDateRangeString] = analyticsData?.dataForComaparisionDateWise[idx]?.round;
            //         obj[selectedDateRangeString] = selectedData?.round;
            //         graphData.push(obj)
            //     //   }
            // })
        // })

        return graphData;
    }
    return <>
    <div style={{marginLeft:"5%"}}>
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
      <Card style={{marginLeft:"5%" , marginRight:"5%"}} className={classes.cardSpacing}>
      <CardContent className={classes.cardContent}>
      <div className={classes.cardRow}>
      <div>
            <Typography className={classes.cardTitle} variant="subtitle1">
              Total Sales
            </Typography>
            <></>
          </div>
      </div>
      <div className={classes.graphWapper}>
        {loading ? <>
          <div className={classes.loader}>
                <CircularProgress size={50} />
              </div>
        </> : <>
        
        <ResponsiveContainer width="100%" height="100%">
        <LineChart
                // width={width < largeScreen ? 700 :  300}
                // height={300}
                data={setArray()}
                margin={{
                  top: 5,
                  right: 5,
                  left: 0,
                  bottom: 5,
                }}
              >
                <CartesianGrid vertical={false}/>
                <XAxis dataKey="name" />
                <YAxis
                hide
                 dataKey="amount"
                 type="number"
                 domain={[0, YMax + 10000]}
                 allowDataOverflow={false}
                 interval={1}
                  />
                {/* <Tooltip content={<CustomToolTipLineGraphDaily customTitle="Total Sales" />} /> */}
                <Legend />
                <Line
                  type="monotone"
                  dataKey={selectedDateRangeString} 
                  stroke="#605CDB"
                strokeWidth={2}
               dot={false}
                  // strokeDasharray="5 5"
                />
                <Line
                  type="monotone"
                  dataKey={comparisonDateRangeString} 
                  strokeWidth={2}
                  dot={false}
                  stroke="#82ca9d"
                  strokeDasharray="5 5"
                />
              </LineChart>
              </ResponsiveContainer >
        </>}
      
      </div>
      </CardContent>
      </Card>
      <div style={{marginLeft:"5%" , marginRight:"5%"}}>
      <HomeStatisticsTable  {...props}/>
      </div>
    </>;
}





HomeStatisticsReviewTotalSales.displayName = "HomeStatisticsReviewTotalSales";
export default HomeStatisticsReviewTotalSales;





