import { WindowTitle } from "@saleor/components/WindowTitle";
import { sectionNames } from "@saleor/intl";
import React from "react";
import { useIntl } from "react-intl";
import { Route, Switch } from "react-router";
import urlJoin from "url-join";

import NotFound from "../NotFound";
import HomeConfigComponent from "./views/ConfigurationKPI/HomeConfigComponent";
import AllUsers from "./views/Roles&Permissions/AllUsers";
import PermissionComponent from "./views/Roles&Permissions/PermissionComponent";
const AdminComponent = () => {
  const intl = useIntl();
  const admin = "/admin/";
  const customerPath = (id: string) => urlJoin(admin, id);
  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.admin)} />
      <Switch>
        <Route
          exact
          path={customerPath("/roles-permissions")}
          component={AllUsers}
        />
        <Route
          path={customerPath("/roles-permissions/permissions")}
          component={PermissionComponent}
        />
        <Route
          path={customerPath("/configure-kpi")}
          component={HomeConfigComponent}
        />
        <Route component={NotFound} />
      </Switch>
    </>
  );
};

export default AdminComponent;
