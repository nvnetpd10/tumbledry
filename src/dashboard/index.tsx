import React, { FC } from "react";
import { useIntl } from "react-intl";
import { Switch, Route } from "react-router-dom";
import Dashboard from "./Dashboard/Dashboard";
import urljoin from "url-join";
import { sectionNames } from "@saleor/intl";
import { WindowTitle } from "@saleor/components/WindowTitle";

const DashboardSection: FC<{}> = () => {
  const intl = useIntl();
  const dashboard = "/dashboard";
  const customerPath = (id: string) => urljoin(dashboard, id);
  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.dashboard)} />
      <Switch>
        <Route exact path={"/dash-board"} component={Dashboard} />
      </Switch>
    </>
  );
};

export default DashboardSection;