import { WindowTitle } from "@saleor/components/WindowTitle";
import { sectionNames } from "@saleor/intl";
import React from "react";
import { useIntl } from "react-intl";
import { Route, Switch } from "react-router-dom";
import urljoin from "url-join";

import NotFound from "../NotFound";
import Revenue from "./Revenue/Revenue";
import RevenueLeakage from "./RevenueLeakage/RevenueLeakage";

const RevenueSection = () => {
  const revenue = "/revenue/";
  const intl = useIntl();
  const customerPath = (id: string) => urljoin(revenue, id);
  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.revenue)} />
      <Switch>
        <Route path={customerPath("/revenue-discount")} component={Revenue} />
        <Route
          path={customerPath("/revenue-leakage")}
          component={RevenueLeakage}
        />
        <Route component={NotFound} />
      </Switch>
    </>
  );
};

export default RevenueSection;
