import { sectionNames } from "@saleor/intl";
import React from "react";
import { useIntl } from "react-intl";
import { Route, Switch } from "react-router-dom";
import urlJoin from "url-join";
import { CreateOrderPath } from "./constant";

import { WindowTitle } from "../components/WindowTitle";
import CreateOrder from "./CreateOrder";
import TopUpService from "./TopUpService";
import NotFound from "../NotFound";
import { CheckoutProvider } from "../containers/CheckoutState";

const CreateOrderSection = () => {
  const intl = useIntl();
  const editOrderSection = "/order/edit/1"; // will fix this while integrating edit order
  const customerPath = (id: string) => urlJoin(CreateOrderPath, id);
  return (
    <Switch>
      <Route
        exact
        path={customerPath(":id/:pickupId?")}
        render={props => (
          <CheckoutProvider>
            <WindowTitle title={intl.formatMessage(sectionNames.createOrder)} />
            <CreateOrder />
          </CheckoutProvider>
        )}
      />
      <Route
        exact
        path={editOrderSection}
        render={props => (
          <CheckoutProvider>
            <WindowTitle title={intl.formatMessage(sectionNames.createOrder)} />
            <CreateOrder />
          </CheckoutProvider>
        )}
      />
      <Route
        path={customerPath(":id/:pickupId?/:addonId/:serviceSlug")}
        render={props => (
          <CheckoutProvider>
            <TopUpService {...props} />
          </CheckoutProvider>
        )}
      />
      <Route component={NotFound} />
    </Switch>
  );
};

export default CreateOrderSection;
