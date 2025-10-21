import React from "react";
import { parse as parseQs } from "qs";
import HomePage from "./views";
import { Switch, Route, RouteComponentProps } from "react-router";
import HomeStatisticsReviewPage from "./components/HomeStatisticsReviewPage/HomeStatisticsReviewPage";
import {
  HomeStatisticsAverageRatingReportDetailsPageNew,
  HomeStatisticsAverageRatingUrl,
  HomeStatisticsEmailSentReportDetailsPageNew,
  HomeStatisticsEmailSentUrl,
  HomeStatisticsQaReceivedReportDetailsPageNew,
  HomeStatisticsQaReceivedUrl,
  HomeStatisticsQueryParams,
  HomeStatisticsReviewReportDetailsPageNew,
  HomeStatisticsReviewReportUrl,
  HomeStatisticsUrlQueryParams,
  homestatisticsUrl
} from "./url";
import HomeStatisticsReviewTotalSales from "./components/HomeStatisticsReviewPage/HomeStatisticsReview/HomeStatisticsReviewTotalSales";
import HomeStatisticsReviewEmailSent from "./components/HomeStatisticsReviewPage/HomeStatisticsReviewEmail/HomeStatisticsReviewEmailSent";
import HomeStatisticsReviewAverageRating from "./components/HomeStatisticsReviewPage/HomeStatisticsAverageReview/HomeStatisticsReviewAverageRating";
import HomeStatisticsReviewQaReceived from "./components/HomeStatisticsReviewPage/HomeStatisticsQaReceived/HomeStatisticsReviewQaReceived";

const HomeStatisticsReviewPageComponent: React.FC<RouteComponentProps<any>> = ({
  match,
  location
}) => {
  const qs = parseQs(location.search.substr(1));
  const params: HomeStatisticsQueryParams = qs;
  console.log("entered in total sales section");
  console.log("params =", params);
  return <HomeStatisticsReviewTotalSales params={params} />;
};

const HomeStatisticsEmailSentPageComponent:React.FC<RouteComponentProps<any>> = ({match, location}) => {
  const qs = parseQs(location.search?.split('?')?.[1]);
  const params: HomeStatisticsUrlQueryParams =qs || parseQs(location.search.substr(1));
  return <HomeStatisticsReviewEmailSent params={params} />
};

const HomeStatisticsQaReceivedPageComponent:React.FC<RouteComponentProps<any>> = ({match, location}) => {
  const qs = parseQs(location.search?.split('?')?.[1]);
  const params: HomeStatisticsUrlQueryParams =qs || parseQs(location.search.substr(1));
  return <HomeStatisticsReviewQaReceived params={params} />
};

const HomeStatisticsAverageRatingPageComponent:React.FC<RouteComponentProps<any>> = ({match, location}) => {
  const qs = parseQs(location.search?.split('?')?.[1]);
  const params: HomeStatisticsUrlQueryParams =qs || parseQs(location.search.substr(1));
  return <HomeStatisticsReviewAverageRating params={params} />
};

const Component = () => {
  return (
    <>
      <Switch>
        <Route exact path="/" component={HomePage} />
        <Route
          exact path={HomeStatisticsReviewReportUrl}
          component={HomeStatisticsReviewPageComponent}
        />
        <Route exact path={HomeStatisticsEmailSentUrl} component={HomeStatisticsEmailSentPageComponent} />
        <Route exact path={HomeStatisticsQaReceivedUrl} component={HomeStatisticsQaReceivedPageComponent} />
        <Route exact path={HomeStatisticsAverageRatingUrl} component={HomeStatisticsAverageRatingPageComponent} />
      </Switch>
    </>
  );
};
export default Component;
