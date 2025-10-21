import { sectionNames } from "@saleor/intl";
import { parse as parseQs } from "qs";
import React from "react";
import { useIntl } from "react-intl";
import { Route, RouteComponentProps, Switch } from "react-router-dom";

import { WindowTitle } from "../components/WindowTitle";
import {
  checkoutListPath,
  CheckoutListUrlQueryParams,
  checkoutPath,
  CheckoutUrlQueryParams
} from "./urls";
// import OrderDetailsComponent from "./views/OrderDetails";
import CheckoutDetailsComponent from "./views/CheckoutDetails";
import { MemoizedCheckoutList } from "./views/CheckoutList/CheckoutList";

const CheckoutList: React.FC<RouteComponentProps<any>> = ({ location }) => {
  const qs = parseQs(location.search.substr(1));
  const params: CheckoutListUrlQueryParams = qs;
  return <MemoizedCheckoutList params={params} />;
};

const CheckoutDetails: React.FC<RouteComponentProps<any>> = ({
  location,
  match
}) => {
  const qs = parseQs(location.search.substr(1));
  const params: CheckoutUrlQueryParams = qs;

  return (
    <CheckoutDetailsComponent
      token={decodeURIComponent(match.params.token)}
      params={params}
    />
  );
};

// const OrderFulfill: React.FC<RouteComponentProps<any>> = ({ match }) => (
//   <OrderFulfillComponent orderId={decodeURIComponent(match.params.id)} />
// );

const Component = () => {
  const intl = useIntl();

  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.checkouts)} />
      <Switch>
        <Route exact path={checkoutListPath} component={CheckoutList} />
        {/* <Route path={orderFulfillPath(":id")} component={OrderFulfill} /> */}
        <Route path={checkoutPath(":token")} component={CheckoutDetails} />
      </Switch>
    </>
  );
};

export default React.memo(Component);
