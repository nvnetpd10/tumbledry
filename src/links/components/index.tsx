import React from "react";
import { useIntl } from "react-intl";
import { Route, RouteComponentProps, Switch } from "react-router-dom";
import { sectionNames } from "@saleor/intl";

import LinkListPage from "./views/LinkListPage";
import { linkListPath } from "../url";
import { WindowTitle } from "@saleor/components/WindowTitle";

const linkList: React.FC<RouteComponentProps<any>> = () => {
  return <LinkListPage />;
};

const Component = () => {
  const intl = useIntl();
  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.links)} />
      <Switch>
        <Route exact path={linkListPath} component={linkList} />
      </Switch>
    </>
  );
};

export default Component;
