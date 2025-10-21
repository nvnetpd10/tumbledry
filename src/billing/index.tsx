import React from "react";
import { Route, Switch } from "react-router";

// import { parse as parseQs } from "qs";
import BillingSection from "./views";

const Component = () => (
  <>
    <Switch>
      <Route exact path="/billing" component={BillingSection} />
    </Switch>
  </>
);
export default Component;
