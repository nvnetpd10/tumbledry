import Stack from "@mui/material/Stack";
import * as React from "react";
import { useIntl } from "react-intl";
import { Route, Switch } from "react-router-dom";

import { WindowTitle } from "../../components/WindowTitle";
import { sectionNames } from "../../intl";
import NotFound from "../../NotFound";
import CustomerAdd from "./components/CustomerAdd";
import CustomerProfile from "./components/CustomerProfile";
import RatingDetails from "./components/RatingDetails";
import CustomerAdvanceAdjustment from "./components/CustomerAdvanceAdjustment";
import CustomerAdvanceListing from "./components/CustomerAdvanceListing";
import CustomerAdvanceProfileDetails from "./components/CustomerAdvanceProfileDetails";
import CustomerBillingHistory from "./components/CustomerBillingHistory";

const CustomerContainer = () => {
  const intl = useIntl();

  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.customers)} />
      <Stack>
        <Switch>
          <Route exact path={"/customers/add"} component={CustomerAdd} />
          <Route exact path={"/customers/rating"} component={RatingDetails} />
          <Route exact path={"/customers/edit/:id"} component={CustomerAdd} />
          <Route
            exact
            path={"/customers/profile/:id"}
            component={CustomerProfile}
          />
          <Route
            exact
            path={"/customers/customer-advance-adjustment"}
            component={CustomerAdvanceAdjustment}
          />
          <Route
            exact
            path={"/customers/customer-advances"}
            component={CustomerAdvanceListing}
          />
          <Route
            exact
            path={"/customers/customer-advances/:id"}
            component={CustomerAdvanceProfileDetails}
          />
          <Route exact path={"/customers/profile/:id"} component={CustomerProfile} />
          <Route exact path={"/customers/billing-history"} component={CustomerBillingHistory} />
          <Route component={NotFound} />
        </Switch>
      </Stack>
    </>
  );
};

export default CustomerContainer;
