import { parse as parseQs } from "qs";
import React, { useEffect, useState } from "react";
import { useIntl } from "react-intl";
import { Route, RouteComponentProps,  Switch } from "react-router-dom";
import AppHeader from "@saleor/components/AppHeader";
import { WindowTitle } from "../components/WindowTitle";
import { cashbackAnalyticsPath, cashbackAnalyticsReportDetailsPage } from "./urls";
import CashbackComponent, { AnalyticsData, DEFAULT_DATA } from "./views/CashbackAnalytics";
import { AnalyticsUrlQueryParams, analyticsReportDetailsPageNew, analyticsUrl } from "../AnalyticsSection/url";
import { AnalyticsReportViewProps } from "../AnalyticsSection/components/AnalyticsReportPage/AnalyticsReportPage";
import { Container } from "@material-ui/core";
import axios from "axios";
import { DateRange } from "materialui-daterange-picker";
import moment from "moment-timezone";
import DateRangeSelector from "../AnalyticsSection/components/DateRangeSelector/DateRangeSelector";
import { setDefaultSelectedDateRange, setDefaultComparisonDateRange, useStyles, getDateRange, DATE_FORMAT_OPTIONS, getFormattedDate } from "../AnalyticsSection/utils";
import PageHeader from "../components/PageHeader";
import SingleSelectField from "../components/SingleSelectField";
import useNavigator from "../hooks/useNavigator";
import useShop from "../hooks/useShop";
import { sectionNames } from "../intl";
import { usePluginDetailQuery } from "../plugins/queries";
import { parseJwt } from "../auth/utils";
import CashbackAnalyticsReportPage from "./CashbackAnalyticsReportPage/CashbackAnalyticsReportPage";


export const Cashback:React.FC<RouteComponentProps<any>> = ({match, location}) => {
  
  const qs = parseQs(location.search.substr(1));
  const params: AnalyticsUrlQueryParams = qs;
  return <CashbackComponent params={params}/>;
};



export const CashbackanalyticsNewReportComponent:React.FC<RouteComponentProps<any>> = ({match, location}) => {
  const qs = parseQs(location.search?.split('?')?.[1]);
  // const qs = parseQs(location.search.substr(1));
  const params: AnalyticsUrlQueryParams =qs || parseQs(location.search.substr(1));
  return <CashbackAnalyticsReportPage params={params} id={match?.params?.id}/>

}

const CashbackAnalyticsComponent = () => {
    const intl = useIntl();
    return (
      <>
      <Switch>
      <Route exact path={cashbackAnalyticsPath} component={Cashback}/>
      <Route
         exact 
          path={cashbackAnalyticsReportDetailsPage(":id")}
          component={CashbackanalyticsNewReportComponent}
          // component={ClassicCashback}
        />
      </Switch>
      </>
    );
  };

export default CashbackAnalyticsComponent;
