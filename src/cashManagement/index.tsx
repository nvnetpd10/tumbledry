import React from "react";
import { useIntl } from "react-intl";
import urlJoin from "url-join";
import { sectionNames } from "@saleor/intl";
import { WindowTitle } from "../components/WindowTitle";
import { Route, Switch } from "react-router-dom";
import DetailedCashbook from "./components/DetailedCashbook";
import Cashbook from "./Cashbook";
import AccountReceivable from "./components/AccountReceivable";
import PaymentType from "./components/PaymentType";
import PaymentTypeAdmin from "./components/PaymentTypeAdmin";
import { parse } from "qs";
import useUser from "@saleor/hooks/useUser.ts";
import { isUserAdmin } from "../misc";

const CashManagement = ({ location }) => {
  const { user } = useUser();
  const isAdmin = isUserAdmin(user) || false;
  const intl = useIntl();
  const cashManagement = "/cash-management/";
  const customerPath = (id: string) => urlJoin(cashManagement, id);

  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.cashManagement)} />
      <Switch>
        <Route
          path={customerPath("/detailed-cashbook/")}
          component={DetailedCashbook}
        />
        <Route
          path={customerPath("/receivable/")}
          component={AccountReceivable}
        />
        <Route
          path={customerPath("/payment-type/")}
          component={isAdmin ? PaymentTypeAdmin : PaymentType}
        />
        <Route exact path={cashManagement} component={Cashbook} />
      </Switch>
    </>
  );
};

export default CashManagement;
