import Stack from "@mui/material/Stack";
import * as React from "react";
import { Route, Switch } from "react-router-dom";
import urlJoin from "url-join";
import NotFound from "@saleor/NotFound";
import StoreManagementRouteLabel from "./components/StoreManagementRouteLabel";
import StoreAdd from "./StoreCreation/StoreAdd";
import DraftTableContainer from "./StoreTerritoryMap/DraftTableContainer/DraftTableContainer";
// import StoreManagementTableContainer from "./components/StoreManagementTableContainer";
import StoreProfile from "./StoreTerritoryMap/StoreProfile";
import StoreProfileHistoryContainer from "./StoreTerritoryMap/StoreProfileHistory/StoreProfileHistoryContainer";

import Receipt from "./StoreCreation/components/Receipt/Receipt";
import FirmDetails from "./StoreCreation/FirmDetails";
import StoreConfiguration from "./StoreCreation/StoreConfiguration";
import DefaultTax from "./StoreCreation/components/DefaultTax/DefaultTax";
import StoreSetup from "./StoreSetup/StoreSetup";
const StoreManagementContainer = () => {
  const storeManagement = "/store-management/";
  const storePath = (id: string) => urlJoin(storeManagement, id);
  return (
    <>
      <Stack spacing={3} mb={10}>
        <Switch>
          <Route
            exact
            path={storePath("/territory-map")}
            component={StoreProfile}
          />
          <Route
            exact
            path={storePath("/territory-map/drafts")}
            component={DraftTableContainer}
          />
          <Route
            path={"/store-management/add-new-store"}
            component={StoreAdd}
          />
          <Route
            exact
            path={"/store-management/Firm-Details"}
            component={FirmDetails}
          />
          <Route
            exact
            path={"/store-management/store-configuration"}
            component={StoreConfiguration}
          />
          <Route
            exact
            path={"/store-management/store/:id/edit"}
            component={StoreAdd}
          />
          <Route
            exact
            path={"/store-management/territory-map/history"}
            component={StoreProfileHistoryContainer}
          />
          <Route exact path={"/store-management/receipt"} component={Receipt} />
          <Route
            exact
            path={"/store-management/default-tax"}
            component={DefaultTax}
          />
          <Route
            exact
            path={"/store-management/store-setup"}
            component={StoreSetup}
          />
          <Route component={NotFound} />
        </Switch>
      </Stack>
    </>
  );
};

export default StoreManagementContainer;
