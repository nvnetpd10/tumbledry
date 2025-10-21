import React from "react";
import { useIntl } from "react-intl";
import { Route, RouteComponentProps, Switch } from "react-router-dom";
import { sectionNames } from "@saleor/intl";
import { asSortParams } from "@saleor/utils/sort";
import { WindowTitle } from "../components/WindowTitle";
import {
  adminLogPath,
  AdminLogListUrlQueryParams,
  AdminLogListUrlSortField,
  adminLogDetailsPath,
  AdminLogDetailsUrlQueryParams
} from "./url";
import AdminLog from "./views/AdminLog";
import { parse as parseQs } from "qs";
import AdminLogDetailsView from "./views/AdminLogDetails";

const adminLogs: React.FC<RouteComponentProps<{}>> = ({ location }) => {
  const qs = parseQs(location.search.substr(1));
  const params: AdminLogListUrlQueryParams = asSortParams(
    { ...qs },
    AdminLogListUrlSortField,
    AdminLogListUrlSortField.date,
    false
  );
  return <AdminLog params={params} />;
};

interface AdminLogDetailsRouteProps {
  id: string;
}
const AdminLogDetails: React.FC<RouteComponentProps<
  AdminLogDetailsRouteProps
>> = ({ location, match }) => {
  const qs = parseQs(location.search.substr(1));
  const params: AdminLogDetailsUrlQueryParams = qs;
  return (
    <AdminLogDetailsView
      id={decodeURIComponent(match.params.id)}
      params={params}
    />
  );
};

const Component = () => {
  const intl = useIntl();
  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.adminLogs)} />
      <Switch>
        <Route exact path={adminLogPath} component={adminLogs} />
        <Route path={adminLogDetailsPath(":id")} component={AdminLogDetails} />
      </Switch>
    </>
  );
};

export default Component;
