import { WindowTitle } from "@saleor/components/WindowTitle";
import { sectionNames } from "@saleor/intl";
import { parse as parseQs } from "qs";
import React from "react";
import { useIntl } from "react-intl";
import { Route, RouteComponentProps, Switch } from "react-router-dom";

import { SubscriptionsListingPage } from "./SubscriptionsListingPage";
import {
  subscriptionsListingPath,
  SubscriptionsListUrlQueryParams
} from "./urls";

const SubscriptionsListPage: React.FC<RouteComponentProps<any>> = () => {
  const qs = parseQs(location.search.substr(1));
  const params: SubscriptionsListUrlQueryParams = qs;
  return <SubscriptionsListingPage params={params} />;
};

const Component = () => {
  const intl = useIntl();

  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.subscriptions)} />
      <Switch>
        <Route
          exact
          path={subscriptionsListingPath}
          component={SubscriptionsListPage}
        />
      </Switch>
    </>
  );
};

export default Component;
