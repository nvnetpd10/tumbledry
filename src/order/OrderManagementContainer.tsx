import Stack from "@mui/material/Stack";
import { WindowTitle } from "@saleor/components/WindowTitle";
import { sectionNames } from "@saleor/intl";
import { isUserAdmin } from "@saleor/misc";
import * as React from "react";
// import StoreProfile from "./components/StoreProfile";
import { useIntl } from "react-intl";
import { Route, Switch } from "react-router-dom";
import OrderDetailsContainer from "./components/OrderDetailsContainer";
import WorkShopNote from "./components/WorkShopNote";
import useUser from "../hooks/useUser";
import MultiOrderManagementTableContainer from "./components/MultiOrderManagementTableContainer";
import OrderManagementRouteLabel from "./components/OrderManagementRouteLabel";
import OrderManagementTableContainer from "./components/OrderManagementTableContainer";
import {
  multiOrdersManagement,
  ordersManagement,
  workshopReport
} from "./urls";
const OrderManagementContainer = () => {
  const intl = useIntl();
  const { user } = useUser();
  const isAdmin = isUserAdmin(user);
  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.orderManagement)} />
      <Stack spacing={3}>
        <Switch>
          {/* <Route
          exact
          path={"/stores"}
          component={StoreManagementTableContainer}
        /> */}
          <Route
            exact
            path={ordersManagement}
            component={MultiOrderManagementTableContainer}
          />
          <Route
            exact
            path={multiOrdersManagement}
            component={MultiOrderManagementTableContainer}
          />
          <Route
            exact
            path={`${ordersManagement}:id`}
            component={MultiOrderManagementTableContainer}
          />
          <Route
            exact
            path={"/orders/order-details/:id"}
            component={OrderDetailsContainer}
          />
          <Route exact path={workshopReport} component={WorkShopNote} />
        </Switch>
      </Stack>
    </>
  );
};
export default OrderManagementContainer;
