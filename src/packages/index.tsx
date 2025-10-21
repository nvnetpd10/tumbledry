import { WindowTitle } from "@saleor/components/WindowTitle";
import { sectionNames } from "@saleor/intl";
import NotFound from "@saleor/NotFound";
import React, { FC } from "react";
import { useIntl } from "react-intl";
import { Route, Switch } from "react-router-dom";
import urljoin from "url-join";

import Package from "./views/PackageForm";
import Main from "./views/main";
import ViewPackage from "./views/viewPackage";
import viewAndAssignPackages from "./viewAndAssignPackages";
import { CustomerPackages } from "./components/ViewAndAssignPackage/CustomerPackages";
const packages: FC = () => {
  const intl = useIntl();
  const packages = "/packages/";
  const packagesPath = (id: string) => urljoin(packages, id);
  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.packages)} />
      <Switch>
        <Route exact path={packagesPath("/")} component={Main} />
        <Route path={packagesPath("add-new-package")} component={Package} />
        <Route path={packagesPath("edit-package/:id")} component={Package} />
        {/* <Route
          path={packagesPath("view-package/:id")}
          component={ViewPackage}
        /> */}
        <Route
          exact
          path={packagesPath("view-packages")}
          component={viewAndAssignPackages}
        />
        <Route
          exact
          path={packagesPath("view-packages/:id")}
          component={viewAndAssignPackages}
        />
        {/* <Route exact path={packagesPath("view-packages")}/> */}
        <Route component={NotFound} />
      </Switch>
    </>
  );
};

export default packages;
