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
import CustomToolTipLineGraphDaily from "../../../AnalyticsSection/components/AnalyticsDataTracker/CustomToolTipLineGraphDaily";
import AnalyticsOrderSalesTable from "../../../AnalyticsSection/components/AnalyticsOrderSalesTable/AnalyticsOrderSalesTable";
import { useStylesReport, getGrowthRate } from "../../../AnalyticsSection/utils";
import CashbackAnalyticsTable from "../../CashbackAnalyticsTable/CashbackAnalyticsTable";

  interface IAnalyticsReportViewProps {
    selectedEndDate: Date;
    selectedStartDate: Date;
    comparisonEndDate: Date;
    comparisonStartDate: Date;
    analyticsData: AnalyticsData;
    selectedDateRangeString: string;
    comparisonDateRangeString: string;
    loading: boolean;
    
}


export const ReportViewAmountCashbackDiscountPercentage: React.FC<IAnalyticsReportViewProps> = props => {

    const { loading, analyticsData, selectedDateRangeString } = props;
    const intl = useIntl()
    const [  width ] = useWindowWidth();
    const navigate = useNavigator();
    const classes = useStylesReport(props);
    const percentChange = getGrowthRate(analyticsData?.growthRate);
    let YMax = Number.MIN_VALUE;
    let YMin = Number.MAX_VALUE;




    const setArray = () => {

        let graphData = [];
        // analyticsData?.dataForComaparisionDateWise?.forEach(comparisonData => {
            const arrayData = analyticsData?.user?.forEach((selectedData, idx) => {
                
                // if (graphData.filter(data => data?.name === moment.utc(selectedData?.date,"YYYY-MM-DD\THH:mm:ss\Z").format("DD MMM")).length === 0) {
                  if(parseInt(selectedData?.amount,10) > YMax){
                    YMax = parseInt(selectedData?.amount,10);
                }
                if(parseInt(selectedData?.amount,10) < YMin){
                  YMin = parseInt(selectedData?.amount,10);
                }
                
                    
                const obj = {
                    name: moment
                      .utc(selectedData?.user_id, "YYYY-MM-DDTHH:mm:ssZ")
                      .format("DD MMM, YY")
                  };
                  obj[selectedDateRangeString] = selectedData?.amount;
                  graphData.push(obj);
                //   }
            })
        // })

        return graphData;
    }
    return <>
      <Card className={classes.cardSpacing}>
      <CardContent className={classes.cardContent}>
      <div className={classes.cardRow}>
      <div>
            <Typography className={classes.cardTitle} variant="subtitle1">
              Cashback Discount Percentage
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
                <Tooltip content={<CustomToolTipLineGraphDaily customTitle="Cashback Discount Percentage" />} />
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
              </ResponsiveContainer >
        </>}
      
      </div>
      </CardContent>
      </Card>
      <CashbackAnalyticsTable {...props}/>
    </>;
}





ReportViewAmountCashbackDiscountPercentage.displayName = "ReportViewAmountCashbackDiscountPercentage";
export default ReportViewAmountCashbackDiscountPercentage;





