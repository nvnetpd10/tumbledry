import { sectionNames } from "@saleor/intl";
import { parse as parseQs } from "qs";
import React from "react";
import { useIntl } from "react-intl";
import { Route, RouteComponentProps, Switch } from "react-router-dom";

import { WindowTitle } from "../components/WindowTitle";
import {
  comboAddPath,
  // collectionAddPath,
  comboListPath,
  ComboListUrlQueryParams,
  comboPath,
  ComboUrlQueryParams
  // CollectionListUrlSortField,
  // collectionPath,
  // CollectionUrlQueryParams
} from "./urls";
import ComboCreatePage from "./views/ComboCreate";
import ComboDetailsView from "./views/ComboDetails";
import ComboListView from "./views/ComboList";

const ComboList: React.FC<RouteComponentProps<{}>> = ({ location }) => {
  const qs = parseQs(location.search.substr(1));
  const params: ComboListUrlQueryParams = qs;
  return <ComboListView params={params} />;
};

interface ComboDetailsRouteProps {
  id: string;
}
const ComboDetails: React.FC<RouteComponentProps<ComboDetailsRouteProps>> = ({
  location,
  match
}) => {
  const qs = parseQs(location.search.substr(1));
  const params: ComboUrlQueryParams = qs;
  return (
    <ComboDetailsView
      id={decodeURIComponent(match.params.id)}
      params={params}
    />
  );
};

const ComboCreate: React.FC<RouteComponentProps<{}>> = ({ location }) => {
  const qs = parseQs(location.search.substr(1));
  const params: ComboUrlQueryParams = qs;
  return <ComboCreatePage params={params} />;
};

const Component = () => {
  const intl = useIntl();

  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.combos)} />
      <Switch>
        <Route exact path={comboListPath} component={ComboList} />
        <Route exact path={comboAddPath} component={ComboCreate} />
        <Route path={comboPath(":id")} component={ComboDetails} />
      </Switch>
    </>
  );
};
export default Component;
