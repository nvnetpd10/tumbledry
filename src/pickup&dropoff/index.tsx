import React from "react";
import { useIntl } from "react-intl";
import urlJoin from "url-join";
import { sectionNames } from "@saleor/intl";
import Pickup from "./views/Pickup";
import { WindowTitle } from "../components/WindowTitle";
import { Route, Switch } from "react-router-dom";
import DropOff from "./views/DropOff";
import AllOrders from "./views/AllOrders";
import AllPickupDropOff from "./views/AllPickupDropOff";
import OrderDetailsRunner from "./views/OrderDetailsRunner";
import { RunnerProvider } from "@saleor/containers/RunnerState";

const PickupNDropOff = () => {
  const intl = useIntl();
  const createOrderSection = "/runner/";
  const customerPath = (id: string) => urlJoin(createOrderSection, id);
  return (
    <RunnerProvider>
      <WindowTitle title={intl.formatMessage(sectionNames.pickupNDropoff)} />
      <Switch>
        <Route path={customerPath("/pickup")} component={Pickup} />
        <Route path={customerPath("/dropOff")} component={DropOff} />
        <Route path={createOrderSection} component={OrderDetailsRunner} />
      </Switch>
    </RunnerProvider>
  );
};

export default PickupNDropOff;
