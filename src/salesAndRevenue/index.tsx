import { sectionNames } from "@saleor/intl";
import { parse as parseQs } from "qs";
import React from "react";
import { useIntl } from "react-intl";
import { Route, RouteComponentProps, Switch } from "react-router-dom";

import { WindowTitle } from "../components/WindowTitle";
import { SalesAndRevenueListUrlQueryParams, salesListPath } from "./urls";
import SalesAndRevenueListComponent from "./views/SalesAndRevenueList";

const SalesAndRevenueList: React.FC<RouteComponentProps<any>> = ({
  location
}) => {
  const qs = parseQs(location.search.substr(1));
  const params: SalesAndRevenueListUrlQueryParams = qs;

  return <SalesAndRevenueListComponent params={params} />;
};

const Component = () => {
  const intl = useIntl();
  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.salesAndRevenue)} />
      <Switch>
        <Route exact path={salesListPath} component={SalesAndRevenueList} />
      </Switch>
    </>
  );
};

export default Component;
