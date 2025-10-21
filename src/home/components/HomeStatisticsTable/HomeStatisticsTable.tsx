import React, { useEffect, useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { makeStyles, withStyles } from "@material-ui/core/styles";
import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import axios from "axios";
import { ANALYTICS_BASE_URL } from "@saleor/AnalyticsSection/config";
import { CircularProgress, Link, Typography } from "@material-ui/core";
import { maybe, renderCollection } from "@saleor/misc";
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
import moment from "moment-timezone";
import {
  getGrowthRate,
  largeScreen,
  useStyles,
  useStylesReport
} from "../../utils";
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

import TableHead from "@material-ui/core/TableHead";
import TableCellHeader from "@saleor/components/TableCellHeader";
import { AnalyticsData } from "../AnalyticsDataTracker/AnalyticsDataTracker";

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

export const HomeStatisticsTable: React.FC<IAnalyticsReportViewProps> = props => {
  const {
    loading,
    analyticsData,
    comparisonDateRangeString,
    selectedDateRangeString
  } = props;
  const intl = useIntl();
  const [width] = useWindowWidth();
  const navigate = useNavigator();
  const classes = useStylesReport(props);
  const percentChangeTotalSales = getGrowthRate(analyticsData?.growthRate);
  const percentChangeAvgOrderAmount = getGrowthRate(
    analyticsData?.growthRateAvgOrdersAmount
  );
  const percentChangeOrderCount = getGrowthRate(
    analyticsData?.growthRateOrdersCount
  );
  return (
    <>
      <Card className={classes.cardSpacing}>
        <ResponsiveTable>
          <TableHead>
            <TableCellHeader>
              <FormattedMessage defaultMessage="Day" />
            </TableCellHeader>
            <TableCellHeader>
              <FormattedMessage defaultMessage="Orders" />
            </TableCellHeader>
            <TableCellHeader>
              <FormattedMessage defaultMessage="Total Sales" />
            </TableCellHeader>
            <TableCellHeader>
              <FormattedMessage defaultMessage="Average Order Amount" />
            </TableCellHeader>
          </TableHead>
        </ResponsiveTable>
        <ResponsiveTable>
          <TableBody>
            <TableRow
              className={classes.tableRow}
              // selected={isSelected}
              // data-test="id"
              // data-test-id={maybe(() => collection.id)}
            >
              <TableCell padding="normal">
                {/* <div className={classes.selectedCell}>
                  {selectedDateRangeString}
                </div>
                {comparisonDateRangeString ? (
                  <div className={classes.comparisonCell}>
                    {comparisonDateRangeString}
                  </div>
                ) : (
                  <></>
                )}
                <div className={classes.tableGrowthRateContainer}>% Change</div> */}
              </TableCell>
              <TableCell padding="normal">
                {/* <div className={classes.selectedCell}>
                  {analyticsData?.dataForSelectedDateRangeCountOrdersCount}
                </div>
                <div className={classes.comparisonCell}>
                  {analyticsData?.dataForComparisionDateRangeOrdersCount}
                </div>
                <div className={classes.tableGrowthRateContainer}>
                  {loading ? (
                    <>
                      <Skeleton className={classes.skeletonLoader} />
                    </>
                  ) : (
                    <>
                      <div
                        className={
                          percentChangeOrderCount?.isNegative
                            ? classes.negativeGrowth
                            : classes.positiveGrowth
                        }
                      >
                        <SVG
                          className={classNames(
                            classes.tableGrowthSvg,
                            percentChangeOrderCount?.isNegative
                              ? classes.negativeGrowth
                              : classes.positiveGrowth
                          )}
                          src={
                            percentChangeOrderCount?.isNegative
                              ? arrowDown
                              : arrowUp
                          }
                        />
                        {percentChangeOrderCount?.val} %
                      </div>
                    </>
                  )}
                </div> */}
              </TableCell>
              <TableCell padding="normal">
                {/* <div className={classes.selectedCell}>
                  {analyticsData?.dataForSelectedDateRange?.toLocaleString(
                    "en-IN",
                    { style: "currency", currency: "INR" }
                  )}
                </div>
                <div className={classes.comparisonCell}>
                  {analyticsData?.dataForComparisionDateRange?.toLocaleString(
                    "en-IN",
                    { style: "currency", currency: "INR" }
                  )}
                </div>
                <div className={classes.tableGrowthRateContainer}>
                  {loading ? (
                    <>
                      <Skeleton className={classes.skeletonLoader} />
                    </>
                  ) : (
                    <>
                      <div
                        className={
                          percentChangeTotalSales?.isNegative
                            ? classes.negativeGrowth
                            : classes.positiveGrowth
                        }
                      >
                        <SVG
                          className={classNames(
                            classes.tableGrowthSvg,
                            percentChangeTotalSales?.isNegative
                              ? classes.negativeGrowth
                              : classes.positiveGrowth
                          )}
                          src={
                            percentChangeTotalSales?.isNegative
                              ? arrowDown
                              : arrowUp
                          }
                        />
                        {percentChangeTotalSales?.val} %
                      </div>
                    </>
                  )}
                </div> */}
              </TableCell>
              <TableCell padding="normal">
                {/* <div className={classes.selectedCell}>
                  {analyticsData?.dataForSelectedDateRangeCountAvgOrdersAmount}
                </div>
                <div className={classes.comparisonCell}>
                  {isNaN(
                    analyticsData?.dataForComparisionDateRangeAvgOrdersAmount
                  )
                    ? 0
                    : analyticsData?.dataForComparisionDateRangeAvgOrdersAmount}
                </div>

                <div className={classes.tableGrowthRateContainer}>
                  {loading ? (
                    <>
                      <Skeleton className={classes.skeletonLoader} />
                    </>
                  ) : (
                    <>
                      <div
                        className={
                          percentChangeAvgOrderAmount?.isNegative
                            ? classes.negativeGrowth
                            : classes.positiveGrowth
                        }
                      >
                        <SVG
                          className={classNames(
                            classes.tableGrowthSvg,
                            percentChangeAvgOrderAmount?.isNegative
                              ? classes.negativeGrowth
                              : classes.positiveGrowth
                          )}
                          src={
                            percentChangeAvgOrderAmount?.isNegative
                              ? arrowDown
                              : arrowUp
                          }
                        />
                        {percentChangeAvgOrderAmount?.val}%
                      </div>
                    </>
                  )}
                </div> */}
              </TableCell>
            </TableRow>
            {renderCollection(
              analyticsData?.dataForSelectedDateWise,
              (selectedData, idx) => {
                return (
                  <TableRow
                    className={classes.tableRow}
                    hover={!!selectedData}
                    key={selectedData?.date}
                    // selected={isSelected}
                    // data-test="id"
                    // data-test-id={maybe(() => collection.id)}
                  >
                    <TableCell padding="normal">
                      {/* <div className={classes.selectedCell}>
                        {moment
                          .utc(selectedData?.date, "YYYY-MM-DDTHH:mm:ssZ")
                          .format("DD MMM, YY")}
                      </div>
                      {analyticsData?.dataForComaparisionDateWise[idx]?.date ? (
                        <div className={classes.comparisonCell}>
                          {moment
                            .utc(
                              analyticsData?.dataForComaparisionDateWise[idx]
                                ?.date,
                              "YYYY-MM-DDTHH:mm:ssZ"
                            )
                            .format("DD MMM, YY")}
                        </div>
                      ) : (
                        <></>
                      )} */}
                    </TableCell>
                    <TableCell padding="normal">
                      {/* <div className={classes.selectedCell}>
                        {selectedData?.count}
                      </div>
                      <div className={classes.comparisonCell}>
                        {analyticsData?.dataForComaparisionDateWise[idx]?.count}
                      </div> */}
                    </TableCell>
                    <TableCell padding="normal">
                      {/* <div className={classes.selectedCell}>
                        {selectedData?.round}
                      </div>
                      <div className={classes.comparisonCell}>
                        {analyticsData?.dataForComaparisionDateWise[idx]?.round}
                      </div> */}
                    </TableCell>
                    <TableCell padding="normal">
                      {/* <div className={classes.selectedCell}>
                        {selectedData?.avg_order_amount}
                      </div>
                      <div className={classes.comparisonCell}>
                        {
                          analyticsData?.dataForComaparisionDateWise[idx]
                            ?.avg_order_amount
                        }
                      </div> */}
                    </TableCell>
                  </TableRow>
                );
              }
            )}
          </TableBody>
        </ResponsiveTable>
      </Card>
    </>
  );
};

HomeStatisticsTable.displayName = "HomeStatisticsTable";
export default HomeStatisticsTable;
