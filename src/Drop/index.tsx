import React from "react";
import { useIntl } from "react-intl";
import urlJoin from "url-join";
import { sectionNames } from "@saleor/intl";
import { WindowTitle } from "../components/WindowTitle";
import { Route, Switch } from "react-router-dom";
import RunnerList from "./RunnerList";


const drop = () => {
  const intl = useIntl();
  const drop = "/drop/";
  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.drop)} />
    <Switch>
        <Route exact path={drop} component={RunnerList} />
    </Switch>
    </>
  );
};

export default drop;
