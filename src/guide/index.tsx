import React from "react";
import { useIntl } from "react-intl";
import { Route, RouteComponentProps, Switch } from "react-router-dom";
import { sectionNames } from "@saleor/intl";
import { WindowTitle } from "../components/WindowTitle";
import GuideListPage from "./views/GuideListPage";
import { guideListPath } from "./url";

const guideList: React.FC<RouteComponentProps<any>> = () => {
  return <GuideListPage />;
};


const Component = () => {
  const intl = useIntl();
  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.guide)} />
      <Switch>
        <Route exact path={guideListPath} component={guideList} />
      </Switch>
    </>
  );
};

export default Component;
